// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders, memoryCache } from "astro/config";
import { rehypeHeadingIds } from "@astrojs/markdown-remark";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
// https://astro.build/config
export default defineConfig({
  site: "https://adelbke.github.io",
  integrations: [mdx(), sitemap()],
  fonts: [
    {
      provider: fontProviders.local(),
      name: "JetBrainsMono",
      cssVariable: "--font-jbmono",
      fallbacks: ["monospace"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/JetBrainsMono/JetBrainsMono-Thin.woff2"],
            weight: 100,
            style: "normal",
            display: "swap",
          },
          {
            src: [
              "./src/assets/fonts/JetBrainsMono/JetBrainsMono-ThinItalic.woff2",
            ],
            weight: 100,
            style: "italic",
            display: "swap",
          },
          {
            src: [
              "./src/assets/fonts/JetBrainsMono/JetBrainsMono-ExtraLight.woff2",
            ],
            weight: 200,
            style: "normal",
            display: "swap",
          },
          {
            src: [
              "./src/assets/fonts/JetBrainsMono/JetBrainsMono-ExtraLightItalic.woff2",
            ],
            weight: 200,
            style: "italic",
            display: "swap",
          },
          {
            src: ["./src/assets/fonts/JetBrainsMono/JetBrainsMono-Light.woff2"],
            weight: 300,
            style: "normal",
            display: "swap",
          },
          {
            src: [
              "./src/assets/fonts/JetBrainsMono/JetBrainsMono-LightItalic.woff2",
            ],
            weight: 300,
            style: "italic",
            display: "swap",
          },
          {
            src: [
              "./src/assets/fonts/JetBrainsMono/JetBrainsMono-Regular.woff2",
            ],
            weight: 400,
            style: "normal",
            display: "swap",
          },
          {
            src: [
              "./src/assets/fonts/JetBrainsMono/JetBrainsMono-Italic.woff2",
            ],
            weight: 400,
            style: "italic",
            display: "swap",
          },
          {
            src: [
              "./src/assets/fonts/JetBrainsMono/JetBrainsMono-Medium.woff2",
            ],
            weight: 500,
            style: "normal",
            display: "swap",
          },
          {
            src: [
              "./src/assets/fonts/JetBrainsMono/JetBrainsMono-MediumItalic.woff2",
            ],
            weight: 500,
            style: "italic",
            display: "swap",
          },
          {
            src: [
              "./src/assets/fonts/JetBrainsMono/JetBrainsMono-SemiBold.woff2",
            ],
            weight: 600,
            style: "normal",
            display: "swap",
          },
          {
            src: [
              "./src/assets/fonts/JetBrainsMono/JetBrainsMono-SemiBoldItalic.woff2",
            ],
            weight: 600,
            style: "italic",
            display: "swap",
          },
          {
            src: ["./src/assets/fonts/JetBrainsMono/JetBrainsMono-Bold.woff2"],
            weight: 700,
            style: "normal",
            display: "swap",
          },
          {
            src: [
              "./src/assets/fonts/JetBrainsMono/JetBrainsMono-BoldItalic.woff2",
            ],
            weight: 700,
            style: "italic",
            display: "swap",
          },
        ],
      },
    },
    {
      provider: fontProviders.google(),
      name: "Newsreader",
      cssVariable: "--font-newsreader",
    },
    {
      provider: fontProviders.local(),
      name: "Atkinson",
      cssVariable: "--font-atkinson",
      fallbacks: ["sans-serif"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/atkinson-regular.woff"],
            weight: 400,
            style: "normal",
            display: "swap",
          },
          {
            src: ["./src/assets/fonts/atkinson-bold.woff"],
            weight: 700,
            style: "normal",
            display: "swap",
          },
        ],
      },
    },
  ],
  vite: {
    plugins: [
      tailwindcss({
        optimize: true,
      }),
    ],
  },
  markdown: {
    rehypePlugins: [
      rehypeHeadingIds, // add the ids first, so the plugin has something to link to
      [rehypeAutolinkHeadings, { behavior: "wrap" }],
    ],
  },
});
