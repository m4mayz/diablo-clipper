export interface Clip {
    id: number;
    title: string;
    start: number;
    end: number;
    reason: string;
    highlight_quote: string;
    hook_text: string;
    social_caption: string;
}

export interface AnalysisResponse {
    video_id: string;
    video_title: string;
    full_text_preview: string;
    clips: Clip[];
}
