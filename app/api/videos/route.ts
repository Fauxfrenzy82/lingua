import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ videoId: null, reason: "video_provider_not_configured" }, { status: 503 });
  }

  const params = request.nextUrl.searchParams;
  const level = (params.get("level") ?? "").toUpperCase();
  const title = (params.get("title") ?? "").replace(/[^\p{L}\p{N}\s&'’-]/gu, " ").replace(/\s+/g, " ").trim().slice(0, 120);
  const unitId = (params.get("unitId") ?? "").replace(/[^a-z0-9-]/gi, "").slice(0, 24);
  if (!/^([A-C][12])$/.test(level) || !title || !unitId) {
    return NextResponse.json({ videoId: null, reason: "invalid_lesson_reference" }, { status: 400 });
  }

  const query = `Spanish ${level} ${title} lesson`;
  const url = new URL("https://www.googleapis.com/youtube/v3/search");
  url.searchParams.set("part", "snippet");
  url.searchParams.set("type", "video");
  url.searchParams.set("videoEmbeddable", "true");
  url.searchParams.set("safeSearch", "strict");
  url.searchParams.set("maxResults", "5");
  url.searchParams.set("order", "relevance");
  url.searchParams.set("q", query);
  url.searchParams.set("key", apiKey);

  try {
    const response = await fetch(url.toString(), { next: { revalidate: 60 * 60 * 24 * 30 } });
    if (!response.ok) {
      return NextResponse.json({ videoId: null, reason: "video_search_failed" }, { status: 502 });
    }
    const data = await response.json();
    const first = Array.isArray(data.items) ? data.items.find((item: any) => /^[A-Za-z0-9_-]{11}$/.test(item?.id?.videoId ?? "")) : null;
    if (!first) {
      return NextResponse.json({ videoId: null, reason: "no_embeddable_result" });
    }
    return NextResponse.json({
      videoId: first.id.videoId,
      title: first.snippet?.title ?? "",
      channelTitle: first.snippet?.channelTitle ?? "",
      unitId,
      cachedForSeconds: 2592000
    }, { headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" } });
  } catch {
    return NextResponse.json({ videoId: null, reason: "video_search_unavailable" }, { status: 502 });
  }
}
