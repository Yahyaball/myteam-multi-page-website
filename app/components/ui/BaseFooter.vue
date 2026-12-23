<script setup lang="ts">
import NavigationMenu from "./NavigationMenu.vue";
import { SOCIAL_LINKS } from "~/constants/social-links.ts";
import SocialMediaHandle from "./SocialMediaHandle.vue";

const nav = useNavRoutes();
const route = useRoute();
</script>

<template>
  <section
    class="relative isolate content-grid bg-brand-950 py-footer-py lg:py-5.25"
  >
    <div
      class="flex flex-col items-center gap-3 text-center mx-auto md:gap-3.75 lg:flex-row w-full lg:justify-between"
    >
      <div
        class="flex flex-col items-center gap-3 md:flex-row w-full md:justify-between md:items-start lg:items-center lg:justify-start lg:gap-15.5"
      >
        <div
          class="flex flex-col items-center gap-3 md:items-start md:justify-between md:h-full"
        >
          <SvgoIcon
            name="icon:logo"
            aria-label="myteam"
            role="img"
            class="h-3 lg:h-5"
          />
          <nav class="flex gap-3">
            <NavigationMenu
              v-for="item in nav.primary"
              :key="item.to"
              :to="item.to"
              :aria-current="route.path === item.to ? 'page' : undefined"
              class="text-preset-7-semibold"
            >
              {{ item.label }}
            </NavigationMenu>
          </nav>
        </div>
        <!-- prettier-ignore -->
        <address class="not-italic text-preset-7-semibold text-surface-0/60 md:text-end lg:text-start">
              987  Hillcrest Lane<br>
              Irvine, CA<br>
              California 92714<br>
              Call Us : <a href="tel:+19498337432" class="hover:text-accent-500 transition-colors">949-833-7432</a>
        </address>
      </div>
      <div
        class="flex flex-col items-center gap-2 md:flex-row md:justify-between w-full md:items-end lg:flex-col lg:gap-6"
      >
        <ul class="flex gap-2 items-center">
          <li v-for="links in SOCIAL_LINKS" :key="links.label">
            <SocialMediaHandle
              :href="links.href"
              :label="links.label"
              :icon="links.icon"
            />
          </li>
        </ul>
        <small class="text-preset-7-semibold text-surface-0/60"
          >Copyright 2026. All Rights Reserved</small
        >
      </div>
    </div>
  </section>
</template>
