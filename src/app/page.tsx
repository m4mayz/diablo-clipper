"use client";

import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import ClipList from "@/components/ClipList";
import { analyzeVideo } from "@/lib/api";
import { AnalysisResponse } from "@/types";
import { AlertCircle } from "lucide-react";

export default function Home() {
    const [isLoading, setIsLoading] = useState(false);
    const [data, setData] = useState<AnalysisResponse | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleAnalyze = async (url: string) => {
        setIsLoading(true);
        setError(null);
        setData(null);

        try {
            const result = await analyzeVideo(url);
            setData(result);
        } catch (err: unknown) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Terjadi kesalahan saat menghubungi server."
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-gray-900 selection:bg-blue-500/30">
            <HeroSection onAnalyze={handleAnalyze} isLoading={isLoading} />

            {error && (
                <div className="max-w-xl mx-auto mb-10 px-4">
                    <div className="bg-red-900/20 border border-red-500/50 text-red-200 p-4 rounded-lg flex items-center gap-3">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        <p>{error}</p>
                    </div>
                </div>
            )}

            {data && <ClipList data={data} />}
        </main>
    );
}
