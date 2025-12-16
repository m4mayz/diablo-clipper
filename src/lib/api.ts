const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function analyzeVideo(url: string) {
    const res = await fetch(`${API_URL}/analyze`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
    });

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.detail || "Gagal memproses video");
    }

    return res.json();
}

export function getDownloadUrl(videoId: string, start: number, end: number) {
    // Backend endpoint: /download/{video_id}?start=...&end=...
    return `${API_URL}/download/${videoId}?start=${start}&end=${end}`;
}
