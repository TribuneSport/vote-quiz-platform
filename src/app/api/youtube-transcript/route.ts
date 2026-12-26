import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtu.be",
  "www.youtube-nocookie.com",
  "youtube-nocookie.com",
]);

function getVideoId(value: string): string | null {
  try {
    const url = new URL(value);

    if (!YOUTUBE_HOSTS.has(url.hostname.toLowerCase())) {
      return null;
    }

    let id = "";

    if (url.hostname.toLowerCase() === "youtu.be") {
      id = url.pathname.split("/").filter(Boolean)[0] ?? "";
    } else {
      id = url.searchParams.get("v") ?? "";

      if (!id) {
        const parts = url.pathname.split("/").filter(Boolean);
        const markerIndex = parts.findIndex((part) =>
          ["shorts", "embed", "live"].includes(part)
        );

        if (markerIndex >= 0) {
          id = parts[markerIndex + 1] ?? "";
        }
      }
    }

    return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

function extractJsonObject(source: string, marker: string): unknown {
  const markerIndex = source.indexOf(marker);

  if (markerIndex < 0) {
    throw new Error("Les informations de la vidéo sont introuvables.");
  }

  const start = source.indexOf("{", markerIndex);

  if (start < 0) {
    throw new Error("Les informations de la vidéo sont incomplètes.");
  }

  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let index = start; index < source.length; index++) {
    const character = source[index];

    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (character === "\\") {
        escaped = true;
      } else if (character === '"') {
        inString = false;
      }

      continue;
    }

    if (character === '"') {
      inString = true;
    } else if (character === "{") {
      depth++;
    } else if (character === "}") {
      depth--;

      if (depth === 0) {
        return JSON.parse(source.slice(start, index + 1));
      }
    }
  }

  throw new Error("Impossible de lire les informations de la vidéo.");
}

function decodeEntities(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, number: string) =>
      String.fromCodePoint(Number(number))
    )
    .replace(/&#x([0-9a-f]+);/gi, (_, number: string) =>
      String.fromCodePoint(parseInt(number, 16))
    );
}

function extractXmlTranscript(xml: string): string {
  const parts = [...xml.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/gi)];

  return parts
    .map((match) =>
      decodeEntities(match[1].replace(/<[^>]*>/g, " "))
    )
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanText(value: string): string {
  return value
    .replace(/\u200b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const videoUrl = String(body?.videoUrl ?? "").trim();

    if (!videoUrl || videoUrl.length > 2000) {
      return NextResponse.json(
        { error: "Indique une adresse YouTube valide." },
        { status: 400 }
      );
    }

    const videoId = getVideoId(videoUrl);

    if (!videoId) {
      return NextResponse.json(
        {
          error:
            "Cette adresse ne semble pas être une URL YouTube valide. Utilise un lien youtube.com ou youtu.be.",
        },
        { status: 400 }
      );
    }

    const watchUrl = `https://www.youtube.com/watch?v=${videoId}&hl=fr`;

    const pageResponse = await fetch(watchUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
        "Accept-Language": "fr-FR,fr;q=0.9,en;q=0.8",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    if (!pageResponse.ok) {
      return NextResponse.json(
        {
          error:
            "YouTube ne permet pas actuellement de consulter cette vidéo depuis le serveur. Essaie d'importer ses sous-titres.",
        },
        { status: 502 }
      );
    }

    const html = await pageResponse.text();

    if (
      html.includes("consent.youtube.com") &&
      !html.includes("ytInitialPlayerResponse")
    ) {
      return NextResponse.json(
        {
          error:
            "YouTube demande une validation de consentement. L'extraction automatique n'est pas disponible pour cette vidéo.",
        },
        { status: 422 }
      );
    }

    let playerResponse: any;

    try {
      playerResponse = extractJsonObject(
        html,
        "ytInitialPlayerResponse"
      );
    } catch {
      return NextResponse.json(
        {
          error:
            "YouTube ne nous a pas transmis les informations nécessaires. La vidéo est peut-être privée, restreinte ou temporairement inaccessible.",
        },
        { status: 422 }
      );
    }

    const videoTitle =
      playerResponse?.videoDetails?.title ?? "Vidéo YouTube";

    const tracks =
      playerResponse?.captions?.playerCaptionsTracklistRenderer
        ?.captionTracks ?? [];

    if (!Array.isArray(tracks) || tracks.length === 0) {
      return NextResponse.json(
        {
          error:
            "Aucun sous-titre accessible n'a été trouvé pour cette vidéo. Tu peux importer un fichier SRT, VTT ou TXT à la place.",
        },
        { status: 422 }
      );
    }

    const sortedTracks = [...tracks].sort((a: any, b: any) => {
      const languageA = String(a.languageCode ?? "").toLowerCase();
      const languageB = String(b.languageCode ?? "").toLowerCase();

      const score = (track: any, language: string) => {
        let value = 0;

        if (language.startsWith("fr")) value += 100;
        else if (language.startsWith("en")) value += 50;

        if (track.kind !== "asr") value += 10;

        return value;
      };

      return score(b, languageB) - score(a, languageA);
    });

    const selectedTrack = sortedTracks[0];

    if (!selectedTrack?.baseUrl) {
      return NextResponse.json(
        {
          error:
            "La piste de sous-titres existe, mais son adresse n'est pas accessible.",
        },
        { status: 422 }
      );
    }

    const captionUrl = new URL(selectedTrack.baseUrl);
    captionUrl.searchParams.set("fmt", "json3");

    const captionResponse = await fetch(captionUrl.toString(), {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
        "Accept-Language": "fr-FR,fr;q=0.9,en;q=0.8",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    if (!captionResponse.ok) {
      return NextResponse.json(
        {
          error:
            "YouTube a refusé l'accès aux sous-titres. Essaie une autre vidéo ou importe un fichier de transcription.",
        },
        { status: 502 }
      );
    }

    const captionContent = await captionResponse.text();
    let transcript = "";

    try {
      const json = JSON.parse(captionContent);
      const events = Array.isArray(json.events) ? json.events : [];

      transcript = events
        .map((event: any) =>
          Array.isArray(event.segs)
            ? event.segs.map((segment: any) => segment.utf8 ?? "").join("")
            : ""
        )
        .join(" ");
    } catch {
      transcript = extractXmlTranscript(captionContent);
    }

    transcript = cleanText(transcript);

    if (transcript.length < 80) {
      return NextResponse.json(
        {
          error:
            "Les sous-titres sont vides ou trop courts pour préparer un quiz.",
        },
        { status: 422 }
      );
    }

    if (transcript.length > 500000) {
      transcript = transcript.slice(0, 500000);
    }

    return NextResponse.json({
      success: true,
      title: videoTitle,
      transcript,
      language: selectedTrack.languageCode ?? "inconnue",
      automatic: selectedTrack.kind === "asr",
    });
  } catch (error) {
    const isTimeout =
      error instanceof Error &&
      (error.name === "TimeoutError" || error.name === "AbortError");

    return NextResponse.json(
      {
        error: isTimeout
          ? "La récupération des sous-titres a pris trop de temps. Réessaie dans quelques instants."
          : "Une erreur est survenue pendant la récupération des sous-titres YouTube.",
      },
      { status: 500 }
    );
  }
}
