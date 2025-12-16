import { AnalysisResponse } from "@/types";
import ClipCard from "./ClipCard";

interface ClipListProps {
    data: AnalysisResponse;
}

export default function ClipList({ data }: ClipListProps) {
    return (
        <div className="max-w-6xl mx-auto px-4 pb-20">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">
                    Hasil Analisis AI
                </h2>
                <p className="text-gray-400">
                    Ditemukan{" "}
                    <span className="text-blue-400">
                        {data.clips.length} klip viral
                    </span>{" "}
                    dari video: {data.video_title}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.clips.map((clip, idx) => (
                    <ClipCard key={idx} clip={clip} videoId={data.video_id} />
                ))}
            </div>
        </div>
    );
}
