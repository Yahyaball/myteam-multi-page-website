<script setup lang="ts">
import BaseHeader from "~/components/ui/BaseHeader.vue";

const isOpen = useTemplateRef<{ isOpen: boolean }>("header");
</script>

<template>
  <div>
    <BaseHeader ref="header" />
    <div class="contents" :inert="isOpen?.isOpen">
      <slot />
    </div>
  </div>
</template>
