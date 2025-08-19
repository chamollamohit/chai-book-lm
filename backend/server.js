import express from 'express';
import cors from 'cors';
import multer from 'multer';
import 'dotenv/config';
import { OpenAI } from 'openai';

// LangChain and Qdrant imports
import { QdrantVectorStore } from "@langchain/qdrant";
import { PDFLoader} from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveUrlLoader } from "@langchain/community/document_loaders/web/recursive_url";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { GoogleGenerativeAI, TaskType } from "@google/generative-ai";

// --- SERVER AND MIDDLEWARE SETUP ---
const app = express();
const port = 3001;
app.use(cors());
app.use(express.json());

// Multer setup for handling PDF file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Store files in the 'uploads' directory
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    },
});
const upload = multer({ storage });


// --- LANGCHAIN TOOL INITIALIZATION (Done once) ---
const embeddings = new GoogleGenerativeAIEmbeddings({
    model: "text-embedding-004",
    taskType: TaskType.RETRIEVAL_DOCUMENT
});

const textSplitter = new RecursiveCharacterTextSplitter({ 
    chunkSize: 500, 
    chunkOverlap: 50
});

const vectorStore = new QdrantVectorStore(embeddings, {
    url: process.env.QDRANT_URL,
    apiKey: process.env.QDRANT_API_KEY,
    collectionName: "chaibook-collection",
});

const client = new OpenAI({
    apiKey: process.env.GOOGLE_API_KEY,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
});



console.log("✅ Tools initialized and connection to Qdrant is ready.");


// --- API ENDPOINT 1: ADD A SOURCE ---
app.post('/api/add-source', upload.single('file'), async (req, res) => {
    const { type, content } = req.body;
    let documents;

    console.log(`\nProcessing source of type: ${type}`);

    try {
        if (type === 'pdf') {
            if (!req.file) return res.status(400).send('No PDF file uploaded.');
            const loader = new PDFLoader(req.file.path);
            documents = await loader.load();
        } else if (type === 'text') {
            documents = [{ pageContent: content, metadata: { source: 'text_string' } }];
        } else if (type === 'website') {
            const loader = new RecursiveUrlLoader(content, { maxDepth: 1, preventOutside: true });
            documents = await loader.load();
        } else {
            return res.status(400).send('Unsupported source type');
        }

        const chunks = await textSplitter.splitDocuments(documents);
        console.log(`✅ Source split into ${chunks.length} chunks. Now uploading in batches...`);

        // Batching logic to avoid payload size errors
        const batchSize = 100;
        for (let i = 0; i < chunks.length; i += batchSize) {
            const batch = chunks.slice(i, i + batchSize);
            await vectorStore.addDocuments(batch);
            console.log(`Uploaded batch ${Math.floor(i / batchSize) + 1} of ${Math.ceil(chunks.length / batchSize)}...`);
        }

        res.status(200).send('Source added successfully!');
    } catch (error) {
        console.error("Error adding source:", error);
        res.status(500).send('Error processing source.');
    }
});


// --- API ENDPOINT 2: CHAT ---
app.post('/api/chat', async (req, res) => {
    const { query: userQuery } = req.body;
    if (!userQuery) return res.status(400).send('Query is required.');

    try {
        const queryEmbeddings = new GoogleGenerativeAIEmbeddings({
            model: "text-embedding-004",
            taskType: TaskType.RETRIEVAL_QUERY,
        });

        // Use a separate vector store instance for querying
        const queryVectorStore = new QdrantVectorStore(queryEmbeddings, {
            url: process.env.QDRANT_URL,
            apiKey: process.env.QDRANT_API_KEY,
            collectionName: "chaibook-collection",
        });

        const retriever = queryVectorStore.asRetriever({ k: 3 });
        const relevantChunks = await retriever.invoke(userQuery);

        const contextText = relevantChunks.map((chunk, index) =>
            `Source ${index + 1}:\n${chunk.pageContent}`
        ).join("\n\n---\n\n");
        
        const SYSTEM_PROMPT = `You are AI Asistant who helps in resolving user query based on the context avaible to you 
        Rules to follow
        - always respond with Page number and content
        - Only answere based on the context from the data you recieved
        - context:\n\nContext:\n${contextText}`;

        const response = await client.chat.completions.create({
            model: 'gemini-2.5-flash-lite',
            messages: [{ role: 'system', content: SYSTEM_PROMPT, },
            { role: 'user', content: userQuery, }]
        });

        res.status(200).json({ answer: response.choices[0].message.content});
    } catch (error) {
        console.error("Error during chat:", error);
        res.status(500).send('Error processing chat request.');
    }
});


// --- START THE SERVER ---
app.listen(port, () => {
    console.log(`Backend server listening at http://localhost:${port}`);
});