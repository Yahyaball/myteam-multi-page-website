<template>
  <section
    class="relative isolate content-grid justify-items-center min-h-[clamp(25.438rem,21.323rem+17.557vw,29.75rem)] mt-[clamp(5rem,2.913rem+8.906vw,7.188rem)] lg:min-h-56.25 lg:mt-[8.3125rem]"
  >
    <div
      class="grid auto-rows-min gap-[clamp(1rem,0.523rem+2.036vw,1.5rem)] text-center items-center max-w-[35.8125rem] lg:grid-cols-[minmax(0,635px)_minmax(0,445px)] lg:max-w-none lg:text-start lg:gap-4 lg:items-start"
    >
      <!-- prettier-ignore -->
      <h1 class="text-preset-4 md:text-preset-2 lg:text-preset-1 lg:min-h-25">
        Find the <br>
        best <strong class="text-rose-500">talent</strong>
      </h1>
      <div class="flex flex-col-reverse justify-between lg:min-h-24.5">
        <p class="text-preset-7-semibold lg:text-preset-6-semibold">
          Finding the right people and building high performing teams can be
          hard. Most companies aren’t tapping into the abundance of global
          talent. We’re about to change that.
        </p>
        <div class="hidden lg:block h-0.5 w-6.25 bg-cyan-100" />
      </div>
    </div>
    <SvgoIcon
      name="icon:bg-pattern-home-2"
      class="absolute bottom-0 w-44.75 left-1/2 -translate-x-1/2 -z-10 pointer-events-none lg:translate-x-0 lg:right-0 lg:left-auto"
    />
    <SvgoIcon
      name="icon:bg-pattern-home-1"
      class="absolute pointer-events-none -z-10 w-25 -left-20.5 -translate-x-1/2"
    />
  </section>
</template>
