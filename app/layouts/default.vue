<script setup lang="ts">
import GetStarted from "~/components/sections/GetStarted.vue";
import BaseFooter from "~/components/ui/BaseFooter.vue";
import BaseHeader from "~/components/ui/BaseHeader.vue";

const isOpen = useTemplateRef<{ isOpen: boolean }>("header");
const nav = useNavRoutes();
const route = useRoute();
</script>

<template>
  <div>
    <div class="pt-header-pt lg:pt-header-pt-desktop">
      <BaseHeader ref="header" />
    </div>
    <div class="contents" :inert="isOpen?.isOpen">
      <main>
        <slot />
      </main>
      <footer>
        <GetStarted v-if="route.path !== nav.contact?.to" />
        <BaseFooter />
      </footer>
    </div>
  </div>
</template>
