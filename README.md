# Frontend Mentor - myteam multi-page website solution

![Vue.js](https://img.shields.io/badge/vue.js-%2335495e.svg?style=for-the-badge&logo=vuedotjs&logoColor=%234FC08D)
![VueUse](https://img.shields.io/badge/vueuse-%2335495e.svg?style=for-the-badge&logo=vueuse&logoColor=%234FC08D)
![Nuxt JS](https://img.shields.io/badge/Nuxt-%23002E3B.svg?style=for-the-badge&logo=nuxt&logoColor=#00DC82)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Zod](https://img.shields.io/badge/zod-%233068b7.svg?style=for-the-badge&logo=zod&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-%23252529.svg?style=for-the-badge&logo=vitest&logoColor=FCC72B)
![Frontend Mentor](https://img.shields.io/badge/Frontend_Mentor-%233F54A3.svg?style=for-the-badge&logo=frontendmentor&logoColor=white)

This is a solution to the [myteam website challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/myteam-multipage-website-mxlEauvW). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshots](#screenshots)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Testing](#testing)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for each page depending on their device's screen size
- See hover states for all interactive elements throughout the site
- See the correct content for each team member on the About page when the `+` icon is clicked
- Receive an error message when the contact form is submitted if:
  - The `Name`, `Email Address` or `Message` fields are empty should show "This field is required"
  - The `Email Address` is not formatted correctly should show "Please use a valid email address"

### Screenshots

| Device  | Viewport | Screenshot                                       |
| ------- | -------- | ------------------------------------------------ |
| Mobile  | 375px    | ![Mobile screenshot](./screenshots/mobile.png)   |
| Tablet  | 768px    | ![Tablet screenshot](./screenshots/tablet.png)   |
| Desktop | 1440px   | ![Desktop screenshot](./screenshots/desktop.png) |

### Links

- Solution URL: [Add solution URL here](https://github.com/Yahyaball/myteam-multi-page-website)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 with a Nuxt 4 file-based app structure (`app/pages`, `app/layouts`, `app/components`, `app/composables`, `app/constants`, `app/schemas`, `app/utils`)
- [Nuxt 4](https://nuxt.com/) and [Vue 3](https://vuejs.org/) Composition API (`<script setup>`, `useTemplateRef`, `useId`)
- [TypeScript](https://www.typescriptlang.org/) for typed props, schema inference, and constants
- [Tailwind CSS 4](https://tailwindcss.com/) with CSS-first design tokens (`@theme`, `@utility`) and the [`tailwind-clamp`](https://www.npmjs.com/package/tailwind-clamp) plugin for fluid spacing/type pairs
- Custom `content-grid` / breakout grid utility with named grid lines for full-bleed decorative SVGs
- [`tailwind-variants`](https://tailwind-variants.org/) with a custom merge config for typography presets (`app/utils/tv.ts`)
- [`@nuxt/image`](https://image.nuxt.com/) for responsive images
- [`nuxt-svgo-loader`](https://github.com/demjay/nuxt-svgo-loader) with namespaced SVG icons (`?component`, `icon:*`) and SVGO `removeViewBox: false`
- [`@nuxt/fonts`](https://fonts.nuxt.com/) for the Livvic font
- [`@vee-validate/nuxt`](https://vee-validate.logaretm.com/v4/) + [`@vee-validate/zod`](https://github.com/logaretm/vee-validate/tree/main/packages/zod) + [Zod 4](https://zod.dev/) for form state and schema validation
- [`@vueuse/nuxt`](https://vueuse.org/) for `useMediaQuery`
- [`@nuxt/a11y`](https://nuxt.com/modules/a11y) and `NuxtRouteAnnouncer` for accessibility defaults
- [`Vitest`](https://vitest.dev/) + [`@nuxt/test-utils`](https://nuxt.com/docs/4.x/getting-started/testing) + [`@vue/test-utils`](https://test-utils.vuejs.org/) + `happy-dom` for component tests
- [`Playwright`](https://playwright.dev/) + `@nuxt/test-utils/playwright` for end-to-end tests against a production build

### What I learned

#### 1. Tailwind 4 `@theme` plus `tailwind-clamp` replaces a JS config

Design tokens live in CSS. Fluid values are declared as a pair of sizes (mobile, desktop) through the `tailwind-clamp` plugin and exposed in the spacing namespace:

```css
@plugin "tailwind-clamp" {
  minsize: 23.4375rem; /* 375px */
  maxsize: 48rem; /* 768px */
}

@theme {
  --clamp-contact-gap: 3.5rem, 4rem;
  --spacing-contact-gap: var(--clamp-contact-gap);
}
```

That means components use normal-looking utilities like `gap-contact-gap` without hard-coded breakpoint jumps, while the typography presets (`--text-preset-*`) bundle size, line-height, and weight together.

#### 2. One `content-grid` utility handles full-bleed decorations

Decorative background patterns need to escape the content column at every viewport. A named-line grid creates `full-width`, `breakout`, and `content` columns once:

```css
@utility content-grid {
  --padding-inline: clamp(1.5rem, 0.546rem + 4.071vw, 2.5rem);
  display: grid;
  grid-template-columns:
    [full-width-start] minmax(var(--padding-inline), 1fr)
    [breakout-start] minmax(0, var(--breakout-size))
    [content-start] min(
      100% - (var(--padding-inline) * 2),
      var(--content-max-width)
    )
    [content-end]
    ...;
}
```

Children default to the content column; `.breakout` and `.full-width` opt into wider columns. Custom `grid-right-*`/`grid-left-*` utilities subtract the inline padding so SVG patterns align with the viewport edge.

#### 3. Navigation derived from route metadata stays in sync

Rather than maintaining a separate nav array, pages declare their navigation metadata and `useNavRoutes()` derives the links from `router.getRoutes()`:

```ts
definePageMeta({
  navLabel: "Contact us",
  navGroup: "cta",
  navOrder: 1,
});
```

The composable filters, groups, and sorts routes, so adding a page automatically adds it to the nav. `aria-current="page"` is set from the active route.

#### 4. Accessible mobile menu needs focus and inert choreography

The mobile drawer closes on route change, Escape, and viewport widening to `md`. Escape and the close button restore focus to the hamburger toggle after Vue flushes the DOM, and the page wrapper becomes `:inert` while the drawer is open so background content leaves the tab order. Transitions are gated behind `prefers-reduced-motion: no-preference`.

#### 5. Dynamic `<component :is>` turns `v-model` into a component prop

In `FormField.vue` the input/textarea control is rendered with `<component :is="type === 'textarea' ? 'textarea' : 'input'" v-model="value">`. Because Vue sees a dynamic component, it compiles `v-model` as component v-model (`modelValue` prop + `update:modelValue` event), which a native `<input>` ignores. The form state updated through the separate `@input="handleChange"` handler, so validation passed while the visible DOM values stayed stale after `resetForm()`.

Switching to one-way `:value="value"` plus the existing input handler fixed it. The regression test now asserts the actual DOM `element.value`, not just component state or attributes — the bug only showed up in the DOM value. The same test doubles as a reminder to verify a test fails when the bug is reintroduced.

#### 6. Accessible validation is more than red text

Each field's error `<span>` is linked to its control with `aria-describedby`, and `aria-invalid` flips with the error state. Tests assert the relationship by resolving the control's `aria-describedby` id to the error element and checking its copy. Empty-submit, invalid-email, error-clears-on-correction, and valid-reset flows are all covered.

#### 7. End-to-end tests caught production-only bugs

Two failures only appeared in the real browser against a production build:

- **SSR 500 on `/contact`** — Nitro externalized `zod`, and the generated SSR bundle referenced `.output/server/zod/v4/locales/index.js` while Nitro copied zod into `.output/server/node_modules/zod`. Adding `nitro.externals.inline: ["zod"]` bundled zod into the server output and fixed the production page.
- **Strict-mode locator clash** — `getByRole("status")` matched both `NuxtRouteAnnouncer` (`role="status"`) and the form's success paragraph. Scoping the locator to the form keeps the route announcer intact and avoids brittle `.first()`/`.nth()` ordering.

Vitest with `happy-dom` could not catch either: the route announcer lives in the app shell and the SSR bug only exists in the Nitro production output.

#### 8. Vitest async validation needs `waitFor`, Playwright doesn't

vee-validate validates asynchronously and debounces slightly, so `flushPromises()` alone raced the success message. `vi.waitFor` retries the callback until the DOM settles. In Playwright, web-first assertions (`toHaveValue`, `toContainText`, `toHaveAttribute`) already retry automatically — no timeouts or explicit waits needed. One Playwright caveat: `sr-only` error elements still have a 1px bounding box, so `toBeVisible()` is weak for visually hidden error states; assert `aria-invalid`, linked error text, or computed styles instead.

### Testing

```bash
# Component tests (Vitest + happy-dom)
npx vitest run

# End-to-end tests (Playwright against a production Nuxt build)
npx playwright install chromium   # once
npx playwright test
```

- `test/nuxt/ContactSection.test.ts` — valid submit clears all fields and announces success; empty submit shows required errors for all fields; invalid email shows the format error while other fields stay valid; correcting the email clears the error without a new submit.
- `tests/contact.spec.ts` — fills the form via accessible labels in a real browser, submits, asserts the form-scoped status message, and verifies every field resets to empty.
- `test/nuxt/BaseHeader.test.ts` — mobile menu ARIA state, focus return on close, and closing on route change.

### Continued development

- **Fluid Tailwind CSS plugin** — migrate the hand-authored `--clamp-*` token pairs in `app/assets/css/main.css` to the `fluid-tailwindcss` plugin so fluid spacing and typography use its utility/theme API consistently and remove the custom plugin-variable plumbing.
- **Ark UI / unstyled component library** — explore [Ark UI](https://ark-ui.com/) (`@ark-ui/vue`) or another unstyled/headless library (for example Reka UI) for interactive primitives such as navigation menus, dialogs, and future form controls. The goal is to keep Tailwind styling and design tokens while delegating focus management, keyboard interaction, and ARIA state to a tested machine, then refactor the custom mobile menu/director card patterns where it makes sense.
- **More e2e coverage** — add Playwright journeys for the mobile menu (Escape, overlay click, focus return, route-change close), the About director card flip, and visible error states at the breakpoints; use the `sr-only` caveat above when asserting visibility.
- **Automated accessibility checks** — add `axe` checks in CI alongside the existing semantic and keyboard tests.
- **Contact submission backend** — connect the validated payload to a real endpoint with loading/error states and only reset after a successful request; keep the current reset behavior for the local demo.
- **CI and deployment** — add a workflow running Vitest, Playwright, and the production build; deploy the Nitro output and replace the placeholder links/screenshots.
- **Reduced-motion audit** — verify all transitions (mobile menu, overlay, card flip) respect `prefers-reduced-motion` across browsers and devices.

### Useful resources

- [Nuxt 4 docs](https://nuxt.com/docs/4.x/getting-started/introduction) — app directory structure, file-based routing, layouts, and `useHead`.
- [Tailwind CSS 4 theme variables](https://tailwindcss.com/docs/theme) — `@theme`, `@utility`, and CSS-first configuration.
- [`tailwind-clamp`](https://www.npmjs.com/package/tailwind-clamp) — fluid sizing pairs for spacing and typography.
- [VeeValidate](https://vee-validate.logaretm.com/v4/) and [Zod](https://zod.dev/) — form state, schema validation, and typed inputs.
- [Vue Test Utils](https://test-utils.vuejs.org/) and [Vitest](https://vitest.dev/) — component testing with `mountSuspended` and `vi.waitFor`.
- [Playwright docs](https://playwright.dev/docs/intro) — locators, strict mode, web-first assertions, and trace viewer.
- [Nuxt test utils](https://nuxt.com/docs/4.x/getting-started/testing) — Vitest and Playwright setup for Nuxt.
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/) — menu button, dialog, and form patterns.
- [Nuxt Route Announcer](https://nuxt.com/docs/4.x/api/components/nuxt-route-announcer) — how Nuxt announces page changes to screen readers.
- [Ark UI](https://ark-ui.com/) — unstyled, accessible UI primitives for the next iteration.
- [web.dev: Learn Accessibility](https://web.dev/learn/accessibility/introduction) — a structured starting point beyond this project.

### AI Collaboration

**Tool:** [opencode](https://opencode.ai) (DeepSeek V4 Flash Free) as a paired mentor.

**How I used it:**

- **Concept coaching** — why dynamic `<component :is>` compiles `v-model` differently from a native input, how `resetForm` merges with initial values, and how Vitest vs Playwright wait strategies differ.
- **Debugging loops** — traced the Playwright `locator.fill` timeout to a production SSR 500 (`zod` externalized by Nitro), then traced the next failure to a strict-mode clash between `NuxtRouteAnnouncer` and the form status message.
- **Test design** — table-driven fixtures for fields and required selectors, `aria-describedby` association assertions, web-first locator scoping, and the reminder to verify tests fail when behavior regresses.
- **Audits** — reviewed form reset behavior, schema/copy alignment with the challenge spec, accessible error wiring, and deployment readiness.

**What worked:**

- **Read the page snapshot before changing locators.** The Playwright error snapshot showed `500 Server Error`; the locator was never the problem.
- **Reproduce in production mode.** Serving `.output/server/index.mjs` locally reproduced the SSR error outside Playwright and confirmed the `nitro.externals.inline` fix.
- **Assert the user-visible contract.** Checking `element.value` caught the reset bug that state/attribute assertions missed; resolving `aria-describedby` caught association bugs that plain text assertions would miss.
- **Small tests, shared tables.** Reusing the same `fields` fixture for filling, resetting, and error checks kept tests DRY and made the five-required-fields decision explicit.

**What didn't:**

- Pasting a sketch `it` block into an existing test without removing the first one — syntax error and duplicated mount. Copy steps, not structure.
- Assuming a passing test proves the behavior — verify with a deliberate regression where it matters.
- Using `getByRole("status")` without considering app-shell live regions.
- Treating `toBeVisible()` as proof an `sr-only` error is visually shown.

**Rule of thumb I'd keep:** treat AI output as a _hypothesis_. TypeScript, a production build, the DOM, and a real browser are the judges.

## Author

- Frontend Mentor - [@Yahyaball](https://www.frontendmentor.io/profile/Yahyaball)
