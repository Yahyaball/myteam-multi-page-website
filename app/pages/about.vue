<script setup lang="ts">
import AboutDirectors from "~/components/sections/about/AboutDirectors.vue";
import AboutIntro from "~/components/sections/about/AboutIntro.vue";

definePageMeta({
  navLabel: "About",
  navGroup: "primary",
  navOrder: 1,
});
</script>

<template>
  <div>
    <AboutIntro />
    <AboutDirectors />
  </div>
</template>
