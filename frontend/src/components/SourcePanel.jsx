import React, { useState } from "react";

function SourcePanel({ onSourceAdded, sources }) {
    const [open, setOpen] = useState(false);
    const [sourceType, setSourceType] = useState("text");
    const [inputValue, setInputValue] = useState("");
    const [file, setFile] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleAddSource = async () => {
        // ... same fetch logic as before ...
        const formData = new FormData();
        formData.append("type", sourceType);
        if (sourceType === "pdf" && file) {
            formData.append("file", file);
        } else if (inputValue) {
            formData.append("content", inputValue);
        } else {
            alert("Please provide content or a file.");
            return;
        }

        setIsLoading(true);
        try {
            const response = await fetch(
                "http://localhost:3001/api/add-source",
                {
                    method: "POST",
                    body: formData,
                }
            );
            if (!response.ok)
                throw new Error(`Server responded with ${response.status}`);
            onSourceAdded({
                type: sourceType,
                name: sourceType === "pdf" ? file.name : inputValue,
            });
            setOpen(false);
            setInputValue("");
            setFile(null);
        } catch (error) {
            console.error("Error adding source:", error);
            alert("Failed to add source.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="p-4 h-full flex flex-col">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
                Sources
            </h2>
            <button
                onClick={() => setOpen(true)}
                className="w-full flex items-center justify-center border border-gray-300 text-gray-700 font-semibold py-2 px-4 rounded-lg hover:bg-gray-50 mb-4 transition-colors"
            >
                <span className="mr-2">+</span> Add Source
            </button>
            <div className="border rounded-lg flex-grow overflow-y-auto bg-white">
                {/* ... sources list code remains the same ... */}
                <ul className="divide-y divide-gray-200">
                    {sources.length === 0 ? (
                        <li className="p-4 text-gray-500">
                            No sources added yet.
                        </li>
                    ) : (
                        sources.map((source, index) => (
                            <li key={index} className="p-4">
                                <p className="font-semibold truncate text-gray-700">
                                    {source.name}
                                </p>
                                <p className="text-sm text-gray-500">
                                    {source.type.toUpperCase()}
                                </p>
                            </li>
                        ))
                    )}
                </ul>
            </div>

            {/* Add Source Dialog/Modal */}
            {open && (
                // --- THIS IS THE CORRECTED LINE ---
                <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md">
                        <h3 className="text-lg font-bold mb-4">
                            Add a New Source
                        </h3>
                        <select
                            value={sourceType}
                            onChange={(e) => setSourceType(e.target.value)}
                            className="w-full p-2 border rounded-md mb-4 bg-white"
                        >
                            <option value="text">Text</option>
                            <option value="website">Website URL</option>
                            <option value="pdf">PDF File</option>
                        </select>
                        {sourceType === "pdf" ? (
                            <input
                                type="file"
                                accept=".pdf"
                                onChange={(e) => setFile(e.target.files[0])}
                                className="w-full p-2 border rounded-md"
                            />
                        ) : (
                            <textarea
                                placeholder={
                                    sourceType === "website"
                                        ? "https://example.com"
                                        : "Paste your text here..."
                                }
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                className="w-full p-2 border rounded-md h-32"
                            />
                        )}
                        <div className="flex justify-end mt-6">
                            <button
                                onClick={() => setOpen(false)}
                                className="px-4 py-2 text-gray-600 rounded-md mr-2 hover:bg-gray-100"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleAddSource}
                                disabled={isLoading}
                                className="px-4 py-2 hover:bg-blue-900 bg-blue-600 text-white rounded-md disabled:bg-blue-300"
                            >
                                {isLoading ? "Uploading..." : "Add"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default SourcePanel;
