import React, { useState } from "react";
import { Link } from "react-router-dom";
import SourcePanel from "../components/SourcePanel";
import ChatPanel from "../components/ChatPanel";

function NotebookPage() {
    const [sources, setSources] = useState([]);

    const handleSourceAdded = (newSource) => {
        setSources((prevSources) => [...prevSources, newSource]);
    };

    return (
        <div className="flex flex-col h-screen bg-gray-100">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 w-full z-10">
                <div className="container mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
                    <Link to="/" className="flex items-center space-x-2">
                        <img
                            src="/logo.png"
                            alt="ChaiiBook LM Logo"
                            className="h-8 w-8"
                        />
                        <span className="text-xl font-semibold text-gray-800">
                            ChaiiBook LM
                        </span>
                    </Link>
                    <nav>
                        {/* You can add more navigation items here in the future */}
                        <Link
                            to="/"
                            className="text-sm font-medium text-gray-600 hover:text-gray-900"
                        >
                            Back to Home
                        </Link>
                    </nav>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex flex-grow overflow-hidden">
                {/* Left Side: Sources Panel */}
                <div className="w-1/4 h-full border-r border-gray-200 bg-white">
                    <SourcePanel
                        onSourceAdded={handleSourceAdded}
                        sources={sources}
                    />
                </div>

                {/* Right Side: Chat Panel */}
                <div className="w-3/4 h-full p-4 sm:p-6">
                    <div className="h-full bg-white rounded-xl shadow-lg">
                        <ChatPanel />
                    </div>
                </div>
            </main>
        </div>
    );
}

export default NotebookPage;
