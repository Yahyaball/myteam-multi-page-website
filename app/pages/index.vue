<script setup lang="ts">
import HomeIntro from "~/components/sections/home/HomeIntro.vue";
import HomeManage from "~/components/sections/home/HomeManage.vue";

definePageMeta({
  navLabel: "Home",
  navGroup: "primary",
  navOrder: 0,
});
</script>

<template>
  <div>
    <HomeIntro />
    <HomeManage />
  </div>
</template>
