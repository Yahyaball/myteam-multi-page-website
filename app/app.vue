<script setup lang="ts">
const route = useRoute();

useHead({
  bodyAttrs: {
    class: "bg-brand-800 text-surface-0 font-livvic",
  },
  title: () => (route.meta.navLabel as string) || "",
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} | myteam` : "myteam";
  },
});
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
