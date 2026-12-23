import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "CODE & PLAY",
    short_name: "CODE & PLAY",
    description:
      "Votes, quiz, jeux et animations pour les particuliers et les professionnels.",
    start_url: "/",
    display: "standalone",
    background_color: "#10152b",
    theme_color: "#10152b",
    orientation: "portrait",
    lang: "fr",
    categories: ["games", "entertainment", "education"],
  };
}
