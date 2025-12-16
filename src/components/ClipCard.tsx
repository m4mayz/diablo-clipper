import { Clip } from "@/types";
import { getDownloadUrl } from "@/lib/api";
import { Download, Clock, Quote, Type, Hash } from "lucide-react";

interface ClipCardProps {
    clip: Clip;
    videoId: string;
}

export default function ClipCard({ clip, videoId }: ClipCardProps) {
    const downloadLink = getDownloadUrl(videoId, clip.start, clip.end);
    const duration = clip.end - clip.start;

    return (
        <div className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-blue-500 transition-all hover:shadow-lg hover:shadow-blue-500/10 group flex flex-col h-full">
            {/* Header: Title & Time */}
            <div className="p-5 border-b border-gray-700 bg-gray-800/50">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1">
                        {clip.title}
                    </h3>
                    <span className="bg-blue-900/40 text-blue-300 px-2 py-1 rounded text-xs font-mono whitespace-nowrap">
                        {clip.start}s - {clip.end}s
                    </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Clock className="w-3 h-3" /> Durasi: {duration} detik
                </div>
            </div>

            {/* Body: Content Details */}
            <div className="p-5 flex-1 space-y-4">
                {/* Why this clip? */}
                <div>
                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">
                        Kenapa Klip Ini?
                    </p>
                    <p className="text-sm text-gray-300 italic">
                        &quot;{clip.reason}&quot;
                    </p>
                </div>

                {/* Highlight Quote */}
                <div className="bg-gray-700/30 p-3 rounded-lg border-l-2 border-yellow-500">
                    <div className="flex items-center gap-2 mb-1 text-yellow-500 text-xs font-bold uppercase">
                        <Quote className="w-3 h-3" /> Momen Penting
                    </div>
                    <p className="text-sm text-gray-200">
                        &quot;{clip.highlight_quote}&quot;
                    </p>
                </div>

                {/* Hook & Caption Grid */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-purple-900/20 p-3 rounded border border-purple-500/30">
                        <div className="flex items-center gap-1 mb-1 text-purple-400 text-xs font-bold">
                            <Type className="w-3 h-3" /> Hook Text
                        </div>
                        <p className="text-sm text-white font-bold">
                            {clip.hook_text}
                        </p>
                    </div>

                    <div className="bg-green-900/20 p-3 rounded border border-green-500/30">
                        <div className="flex items-center gap-1 mb-1 text-green-400 text-xs font-bold">
                            <Hash className="w-3 h-3" /> Caption
                        </div>
                        <p className="text-sm text-white">
                            {clip.social_caption}
                        </p>
                    </div>
                </div>
            </div>

            {/* Footer: Action */}
            <div className="p-4 bg-gray-900 border-t border-gray-700">
                <a
                    href={downloadLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-lg font-medium transition-colors text-sm"
                >
                    <Download className="w-4 h-4" /> Download Video
                </a>
            </div>
        </div>
    );
}
