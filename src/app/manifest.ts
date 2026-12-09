import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dinesh Kumar S — Software Developer Portfolio",
    short_name: "Dinesh Kumar",
    description:
      "Software developer portfolio of Dinesh Kumar featuring full-stack projects, technical toolkit, experience, and verified credentials.",
    start_url: "/",
    display: "standalone",
    background_color: "#F2F0E9",
    theme_color: "#111411",
    icons: [
      {
        src: "/icon.png",
        sizes: "64x64",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
