import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PKM Consultants",
    short_name: "PKM",
    description:
      "MEPF design and engineering consultancy based in Chennai, India.",
    start_url: "/",
    display: "browser",
    background_color: "#f7fbff",
    theme_color: "#261CC1",
    icons: [
      { src: "/icons/pkm-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/pkm-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
