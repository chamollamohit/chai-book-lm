import React from "react";
import { Link } from "react-router-dom";

// SVG Icon components...
const UploadIcon = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 text-[#5E5CE6]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7 16a4 4 0 01-4-4V7a4 4 0 014-4h10a4 4 0 014 4v5a4 4 0 01-4 4H7z"
        />
    </svg>
);
const InsightsIcon = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 text-[#5E5CE6]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
        />
    </svg>
);
const CitationIcon = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 text-[#5E5CE6]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
    </svg>
);

function LandingPage() {
    return (
        <div className="min-h-screen bg-[#F9F9FB] text-[#1D1D1F] font-sans flex flex-col">
            {/* Header */}
            <header className="w-full fixed mb-12">
                {/* ... header code remains the same ... */}
                <div className="container mx-auto px-6 py-5 flex justify-between items-center">
                    <Link to="/" className="flex items-center space-x-2">
                        <img
                            src="/logo.png"
                            alt="ChaiiBook LM Logo"
                            className="h-8 w-8"
                        />
                        <span className="text-xl font-bold">ChaiiBook LM</span>
                    </Link>
                    <nav>
                        <Link
                            to="/notebook"
                            className="bg-gray-200 text-[#1D1D1F] font-semibold px-5 py-2 rounded-lg hover:bg-gray-300 transition-colors text-sm"
                        >
                            Go to App
                        </Link>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <main className="flex-grow flex items-center">
                <div className="container mx-auto px-6 text-center mb-14 p-14">
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
                        <span className="bg-gradient-to-r from-[#5E5CE6] to-blue-400 text-transparent bg-clip-text">
                            Your AI-Powered Research Partner
                        </span>
                    </h1>
                    {/* --- INCREASED MARGIN HERE --- */}
                    <p className="text-lg text-[#6E6E73] max-w-2xl mx-auto mb-12">
                        Create a personalized knowledge base from your documents
                        and get answers grounded in your sources.
                    </p>
                    <Link
                        to="/notebook"
                        className="bg-[#5E5CE6] text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:bg-[#4F4BDE] transform hover:-translate-y-1 transition-all"
                    >
                        Start Your Notebook
                    </Link>
                </div>
            </main>

            {/* Features Section */}
            <section className="py-20 bg-white">
                {/* ... features section code remains the same ... */}
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                        <div className="p-6">
                            <div className="flex justify-center mb-4">
                                <UploadIcon />
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-[#1D1D1F]">
                                Upload your sources
                            </h3>
                            <p className="text-[#6E6E73]">
                                Upload PDFs, websites, YouTube videos, and more.
                                NotebookLM will summarize them and make
                                interesting connections, all powered by Gemini’s
                                multimodal understanding.
                            </p>
                        </div>
                        <div className="p-6">
                            <div className="flex justify-center mb-4">
                                <InsightsIcon />
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-[#1D1D1F]">
                                Instant insights
                            </h3>
                            <p className="text-[#6E6E73]">
                                With all of your sources in place, NotebookLM
                                becomes a personalized AI expert in the
                                information that matters most to you.
                            </p>
                        </div>
                        <div className="p-6">
                            <div className="flex justify-center mb-4">
                                <CitationIcon />
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-[#1D1D1F]">
                                See the source, not just the answer
                            </h3>
                            <p className="text-[#6E6E73]">
                                Gain confidence in every response because
                                NotebookLM provides clear citations for its
                                work, showing you the exact quotes from your
                                sources.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-6">
                {/* ... footer code remains the same ... */}
                <div className="container mx-auto px-6 text-center text-[#6E6E73] text-sm">
                    <p>Your AI, Your Data.</p>
                </div>
            </footer>
        </div>
    );
}

export default LandingPage;
