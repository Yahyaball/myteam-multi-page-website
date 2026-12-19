import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  modules: [
    "@nuxt/a11y",
    "@nuxt/eslint",
    "@nuxt/fonts",
    "@nuxt/hints",
    "@nuxt/test-utils/module",
    "nuxt-svgo-loader",
    "@vueuse/nuxt/module",
    "@nuxt/devtools",
  ],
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
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
});
