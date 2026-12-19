<script setup lang="ts">
import BaseButton from "./BaseButton.vue";
import NavigationMenu from "./NavigationMenu.vue";

const nav = useNavRoutes();
const route = useRoute();
const isOpen = ref(false);
const menuButton = useTemplateRef<HTMLButtonElement>("menu-button");
const isTablet = useMediaQuery("(min-width: 48rem)");

function toggleMenu() {
  isOpen.value = !isOpen.value;
}

function closeMenu({ restoreFocus = false } = {}) {
  isOpen.value = false;

  if (restoreFocus) {
    requestAnimationFrame(() => menuButton.value?.focus());
  }
}

function onKeyDown(event: KeyboardEvent) {
  if (isOpen.value && event.key === "Escape") {
    closeMenu({ restoreFocus: true });
  }
}

watch(
  () => route.fullPath,
  () => {
    isOpen.value = false;
  },
);

watch(isTablet, (value) => {
  if (value) isOpen.value = false;
});

onMounted(() => window.addEventListener("keydown", onKeyDown));
onBeforeUnmount(() => window.removeEventListener("keydown", onKeyDown));

defineExpose({ isOpen });
</script>

<template>
  <header class="content-grid">
    <div class="flex justify-between items-center">
      <div class="flex gap-6">
        <NuxtLink to="/" aria-label="myteam" class="cursor-pointer">
          <SvgoIcon name="icon:logo" aria-hidden="true" class="h-4" />
        </NuxtLink>
        <nav aria-label="Primary navigation" class="hidden md:flex gap-5">
          <NavigationMenu
            v-for="item in nav.primary"
            :key="item.to"
            :to="item.to"
            :aria-current="route.path === item.to ? 'page' : undefined"
          >
            {{ item.label }}
          </NavigationMenu>
        </nav>
      </div>
      <BaseButton
        v-if="nav.contact"
        :to="nav.contact.to"
        :aria-current="route.path === nav.contact.to ? 'page' : undefined"
        class="max-md:hidden min-w-19"
        intent="primary"
        >{{ nav.contact.label }}</BaseButton
      >
      <button
        ref="menu-button"
        type="button"
        :aria-expanded="isOpen"
        aria-controls="mobile-site-nav"
        aria-label="Toggle navigation menu"
        class="size-4 flex items-center justify-end cursor-pointer md:hidden"
        @click="toggleMenu"
      >
        <SvgoIcon name="icon:icon-hamburger" aria-hidden="true" class="w-2.5" />
      </button>
    </div>
    <Transition name="mobile-menu">
      <div
        v-if="isOpen"
        class="isolate fixed h-dvh w-full max-w-[15.9375rem] bg-teal-700 right-0 flex justify-center py-7 z-20 md:hidden top-0"
      >
        <div class="w-25.75 flex flex-col gap-5 items-end z-20">
          <button
            type="button"
            aria-label="Close navigation menu"
            class="cursor-pointer"
            @click="closeMenu({ restoreFocus: true })"
          >
            <SvgoIcon
              name="icon:icon-close"
              aria-hidden="true"
              class="w-[1.01625rem]"
            />
          </button>
          <div class="flex flex-col gap-4 w-full">
            <nav
              id="mobile-site-nav"
              aria-label="Primary navigation"
              class="flex flex-col gap-3"
            >
              <NavigationMenu
                v-for="item in nav.primary"
                :key="item.to"
                :to="item.to"
                :aria-current="route.path === item.to ? 'page' : undefined"
                @click="closeMenu()"
              >
                {{ item.label }}
              </NavigationMenu>
            </nav>
            <BaseButton
              v-if="nav.contact"
              :to="nav.contact.to"
              :aria-current="route.path === nav.contact.to ? 'page' : undefined"
              intent="primary"
              @click="closeMenu()"
              >{{ nav.contact.label }}</BaseButton
            >
          </div>
        </div>
        <SvgoIcon
          name="icon:bg-pattern-about-1-mobile-nav-1"
          class="absolute w-25 bottom-0 -right-12.5"
        />
      </div>
    </Transition>
    <Transition name="overlay">
      <div
        v-if="isOpen"
        class="fixed inset-0 bg-neutral-950/50 z-10 md:hidden"
        @click="closeMenu()"
      />
    </Transition>
  </header>
</template>

<style scoped>
.mobile-menu-enter-active {
  @media (prefers-reduced-motion: no-preference) {
    transition: transform 200ms
      linear(
        0,
        0.0167,
        0.0334,
        0.0499,
        0.0663,
        0.0826,
        0.0987,
        0.1148,
        0.1307,
        0.1465,
        0.1622,
        0.1778,
        0.1933,
        0.2086,
        0.2238,
        0.2389,
        0.2539,
        0.2688,
        0.2835,
        0.2981,
        0.3126,
        0.327,
        0.3413,
        0.3554,
        0.3694,
        0.3833,
        0.397,
        0.4106,
        0.4241,
        0.4375,
        0.4508,
        0.4639,
        0.4769,
        0.4897,
        0.5025,
        0.5151,
        0.5275,
        0.5399,
        0.5521,
        0.5641,
        0.5761,
        0.5879,
        0.5995,
        0.6111,
        0.6225,
        0.6337,
        0.6448,
        0.6558,
        0.6667,
        0.6774,
        0.6879,
        0.6983,
        0.7086,
        0.7187,
        0.7287,
        0.7385,
        0.7482,
        0.7578,
        0.7672,
        0.7764,
        0.7855,
        0.7944,
        0.8032,
        0.8118,
        0.8203,
        0.8286,
        0.8367,
        0.8447,
        0.8525,
        0.8602,
        0.8677,
        0.875,
        0.8822,
        0.8892,
        0.896,
        0.9026,
        0.9091,
        0.9153,
        0.9214,
        0.9273,
        0.9331,
        0.9386,
        0.9439,
        0.949,
        0.954,
        0.9587,
        0.9632,
        0.9675,
        0.9716,
        0.9755,
        0.9791,
        0.9825,
        0.9856,
        0.9885,
        0.9911,
        0.9935,
        0.9955,
        0.9972,
        0.9986,
        0.9996,
        1
      );
  }
}

.mobile-menu-leave-active {
  @media (prefers-reduced-motion: no-preference) {
    transition: transform 200ms
      linear(
        0,
        0.0004,
        0.0014,
        0.0028,
        0.0045,
        0.0065,
        0.0089,
        0.0115,
        0.0144,
        0.0175,
        0.0209,
        0.0245,
        0.0284,
        0.0325,
        0.0368,
        0.0413,
        0.046,
        0.051,
        0.0561,
        0.0614,
        0.0669,
        0.0727,
        0.0786,
        0.0847,
        0.0909,
        0.0974,
        0.104,
        0.1108,
        0.1178,
        0.125,
        0.1323,
        0.1398,
        0.1475,
        0.1553,
        0.1633,
        0.1714,
        0.1797,
        0.1882,
        0.1968,
        0.2056,
        0.2145,
        0.2236,
        0.2328,
        0.2422,
        0.2518,
        0.2615,
        0.2713,
        0.2813,
        0.2914,
        0.3017,
        0.3121,
        0.3226,
        0.3333,
        0.3442,
        0.3552,
        0.3663,
        0.3775,
        0.3889,
        0.4005,
        0.4121,
        0.4239,
        0.4359,
        0.4479,
        0.4601,
        0.4725,
        0.4849,
        0.4975,
        0.5103,
        0.5231,
        0.5361,
        0.5492,
        0.5625,
        0.5759,
        0.5894,
        0.603,
        0.6167,
        0.6306,
        0.6446,
        0.6587,
        0.673,
        0.6874,
        0.7019,
        0.7165,
        0.7312,
        0.7461,
        0.7611,
        0.7762,
        0.7914,
        0.8067,
        0.8222,
        0.8378,
        0.8535,
        0.8693,
        0.8852,
        0.9013,
        0.9174,
        0.9337,
        0.9501,
        0.9666,
        0.9833,
        1
      );
  }
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  transform: translateX(100%);
}

.overlay-enter-active,
.overlay-leave-active {
  transition: opacity 200ms linear;
}

.overlay-enter-from,
.overlay-leave-to {
  opacity: 0;
}
</style>
