import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "LINGUA — Spanish Learning Studio",
    short_name: "LINGUA",
    description: "Build Spanish from first principles through structured lessons, practice and cultural immersion.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f5ef",
    theme_color: "#15231f",
    orientation: "portrait-primary",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" }
    ]
  };
}
