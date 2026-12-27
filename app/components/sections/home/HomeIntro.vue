<template>
  <section
    class="relative isolate content-grid justify-items-center min-h-home-intro-min-h mt-intro-mt lg:min-h-56.25 lg:mt-intro-mt-desktop"
  >
    <div
      class="grid auto-rows-min gap-home-intro-gap text-center items-center max-w-main lg:grid-cols-hero lg:max-w-none lg:text-start lg:gap-4 lg:items-start"
    >
      <!-- prettier-ignore -->
      <h1 class="text-preset-4 md:text-preset-2 lg:text-preset-1 lg:min-h-25">
        Find the <br>
        best <strong class="text-accent-500">talent</strong>
      </h1>
      <div class="flex flex-col-reverse justify-between lg:min-h-24.5">
        <p class="text-preset-7-semibold lg:text-preset-6-semibold">
          Finding the right people and building high performing teams can be
          hard. Most companies aren’t tapping into the abundance of global
          talent. We’re about to change that.
        </p>
        <div class="hidden lg:block h-0.5 w-6.25 bg-highlight-100" />
      </div>
    </div>
    <SvgoIcon
      name="icon:bg-pattern-home-2"
      class="absolute bottom-0 w-44.75 left-1/2 -translate-x-1/2 -z-10 pointer-events-none lg:translate-x-0 lg:right-0 lg:left-auto"
      aria-hidden="true"
    />
    <SvgoIcon
      name="icon:bg-pattern-home-1"
      class="absolute pointer-events-none -z-10 w-25 breakout -grid-left-12.5 hidden lg:block"
      aria-hidden="true"
    />
  </section>
</template>
