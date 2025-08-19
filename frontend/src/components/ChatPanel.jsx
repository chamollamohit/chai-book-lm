import React, { useState } from "react";

function ChatPanel() {
    const [messages, setMessages] = useState([]);
    const [query, setQuery] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSend = async () => {
        if (!query.trim()) return;

        const newMessages = [...messages, { sender: "user", text: query }];
        setMessages(newMessages);
        const currentQuery = query;
        setQuery("");
        setIsLoading(true);

        try {
            const response = await fetch("http://localhost:3001/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ query: currentQuery }),
            });
            if (!response.ok)
                throw new Error(`Server responded with ${response.status}`);
            const data = await response.json();
            setMessages([...newMessages, { sender: "ai", text: data.answer }]);
        } catch (error) {
            console.error("Error fetching chat response:", error);
            setMessages([
                ...newMessages,
                { sender: "ai", text: "Sorry, something went wrong." },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="h-full flex flex-col p-4 sm:p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Chat</h2>

            <div className="flex-grow overflow-y-auto pr-4 space-y-4">
                {messages.length === 0 && (
                    <div className="h-full flex items-center justify-center">
                        <p className="text-gray-500">
                            Ask a question to get started...
                        </p>
                    </div>
                )}
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`flex ${
                            msg.sender === "user"
                                ? "justify-end"
                                : "justify-start"
                        }`}
                    >
                        <div
                            className={`max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-2xl ${
                                msg.sender === "user"
                                    ? "bg-blue-600 text-white rounded-br-none"
                                    : "bg-gray-200 text-gray-800 rounded-bl-none"
                            }`}
                        >
                            <p className="text-sm whitespace-pre-wrap">
                                {msg.text}
                            </p>
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="text-center text-gray-500">
                        AI is thinking...
                    </div>
                )}
            </div>

            <div className="mt-4 p-2 border-2 border-gray-200 rounded-lg shadow-sm bg-white">
                <div className="flex items-center">
                    <input
                        type="text"
                        className="w-full p-2 border-none focus:ring-0"
                        placeholder="Ask a question about your sources..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleSend()}
                        disabled={isLoading}
                    />
                    {/* --- CORRECTED BUTTON --- */}
                    <button
                        onClick={handleSend}
                        disabled={isLoading || !query.trim()}
                        className="p-2 text-blue-600 disabled:text-gray-400 transition-colors font-bold text-2xl"
                    >
                        ➤
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ChatPanel;
