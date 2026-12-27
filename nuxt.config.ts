import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

export default defineNuxtConfig({
  app: {
    head: {
      title: "myteam",
      htmlAttrs: {
        lang: "en",
      },
    },
  },
  modules: [
    "@nuxt/a11y",
    "@nuxt/eslint",
    "@nuxt/fonts",
    "@nuxt/hints",
    "@nuxt/test-utils/module",
    "nuxt-svgo-loader",
    "@vueuse/nuxt/module",
    "@nuxt/devtools",
    "@nuxt/image",
    "@vee-validate/nuxt",
    "nuxt-zod",
  ],
  image: {
    dir: fileURLToPath(new URL("./app/assets/images", import.meta.url)),
  },
  svgoLoader: {
    svgoConfig: {
      plugins: [
        {
          name: "preset-default",
          params: {
            overrides: {
              removeViewBox: false,
            },
          },
        },
        "removeDimensions",
      ],
    },
    namespaces: [
      {
        prefix: "icon",
        dir: "./app/assets/svg",
      },
    ],
  },
  compatibilityDate: "2025-07-15",
  nitro: {
    externals: {
      inline: ["zod"],
    },
  },
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
});
