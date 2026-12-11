import { NextRequest, NextResponse } from "next/server";
import { curatedVideoForUnit } from "@/lib/video-library";

export const runtime = "nodejs";

const validVideoId = /^[A-Za-z0-9_-]{11}$/;

async function verifyPublicEmbed(videoId: string) {
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const endpoint = new URL("https://www.youtube.com/oembed");
  endpoint.searchParams.set("url", watchUrl);
  endpoint.searchParams.set("format", "json");
  try {
    const response = await fetch(endpoint, {
      headers: { "User-Agent": "LINGUA lesson media verifier/1.0" },
      next: { revalidate: 60 * 60 * 24 * 7 }
    });
    if (!response.ok) return null;
    const data = await response.json();
    if (typeof data.title !== "string" || typeof data.html !== "string") return null;
    const match = data.html.match(/src="https:\/\/www\.youtube(?:-nocookie)?\.com\/embed\/([A-Za-z0-9_-]{11})/);
    if (!match || match[1] !== videoId) return null;
    return { title: data.title as string };
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const level = (params.get("level") ?? "").toUpperCase();
  const query = (params.get("query") ?? "").replace(/[^\p{L}\p{N}\s&'’-]/gu, " ").replace(/\s+/g, " ").trim().slice(0, 180);
  const lessonId = (params.get("lessonId") ?? "").replace(/[^a-z0-9-]/gi, "").slice(0, 40);
  if (!/^([A-C][12])$/.test(level) || !query || !/^es-[a-z0-9-]+-s[1-5]$/i.test(lessonId)) {
    return NextResponse.json({ videoId: null, reason: "invalid_lesson_reference" }, { status: 400 });
  }

  const unitId = lessonId.replace(/^es-/, "").replace(/-s[1-5]$/i, "");
  const sessionNumber = Number(lessonId.match(/-s([1-5])$/i)?.[1] ?? "1");
  const curated = curatedVideoForUnit(unitId, sessionNumber);
  if (curated && curated.level === level && validVideoId.test(curated.id)) {
    const verified = await verifyPublicEmbed(curated.id);
    if (verified) {
      return NextResponse.json({
        videoId: curated.id,
        title: verified.title,
        channelTitle: curated.channel,
        sourceUrl: curated.url,
        source: "curated",
        match: curated.match,
        subtitles: curated.subtitles,
        lessonId,
        unitId,
        cachedForSeconds: 604800
      }, { headers: { "Cache-Control": "public, s-maxage=604800, stale-while-revalidate=2592000" } });
    }
  }

  // Optional dynamic discovery remains available when an API key is configured.
  // The curated library above works without a Google Cloud key.
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ videoId: null, reason: curated ? "curated_video_not_embeddable" : "no_curated_video_for_unit" });
  }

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
    const first = Array.isArray(data.items) ? data.items.find((item: any) => validVideoId.test(item?.id?.videoId ?? "")) : null;
    if (!first) {
      return NextResponse.json({ videoId: null, reason: "no_embeddable_result" });
    }
    return NextResponse.json({
      videoId: first.id.videoId,
      title: first.snippet?.title ?? "",
      channelTitle: first.snippet?.channelTitle ?? "",
      source: "youtube-search",
      lessonId,
      cachedForSeconds: 2592000
    }, { headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" } });
  } catch {
    return NextResponse.json({ videoId: null, reason: "video_search_unavailable" }, { status: 502 });
  }
}
