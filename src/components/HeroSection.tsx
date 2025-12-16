"use client";

import { useState } from "react";
import { Link2, Loader2, Scissors } from "lucide-react";

interface HeroSectionProps {
    onAnalyze: (url: string) => void;
    isLoading: boolean;
}

export default function HeroSection({
    onAnalyze,
    isLoading,
}: HeroSectionProps) {
    const [url, setUrl] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (url.trim()) onAnalyze(url);
    };

    return (
        <div className="text-center py-20 px-4">
            <div className="flex justify-center mb-6">
                <div className="bg-blue-600 p-3 rounded-xl shadow-lg shadow-blue-500/30">
                    <Scissors className="w-10 h-10 text-white" />
                </div>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6">
                AI Video <span className="text-blue-500">Clipper</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
                Ubah video YouTube panjang menjadi klip viral pendek dalam
                hitungan detik menggunakan AI.
            </p>

            <form onSubmit={handleSubmit} className="max-w-xl mx-auto relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Link2 className="h-5 w-5 text-gray-500" />
                </div>
                <input
                    type="url"
                    required
                    placeholder="Tempel link YouTube di sini..."
                    className="block w-full pl-12 pr-32 py-4 bg-gray-800 border border-gray-700 rounded-full text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                />
                <button
                    type="submit"
                    disabled={isLoading}
                    className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 rounded-full transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin" />{" "}
                            Proses...
                        </>
                    ) : (
                        "Potong"
                    )}
                </button>
            </form>
        </div>
    );
}
