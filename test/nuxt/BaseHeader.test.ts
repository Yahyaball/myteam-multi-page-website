import { mountSuspended } from "@nuxt/test-utils/runtime";
import { enableAutoUnmount, flushPromises } from "@vue/test-utils";
import { vi, beforeEach, describe, it, expect, afterEach } from "vitest";
import BaseHeader from "~/components/ui/BaseHeader.vue";

enableAutoUnmount(afterEach);

async function mountHeader() {
  return mountSuspended(BaseHeader, { attachTo: document.body });
}

describe("BaseHeader", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.body.innerHTML = "";
    window.happyDOM.setViewport({ width: 375, height: 567 });
  });
  it("exposes the toggle button with correct accessible state when closed", async () => {
    const wrapper = await mountHeader();
    const toggle = wrapper.get('button[aria-label="Toggle navigation menu"]');

    expect(toggle.attributes("aria-expanded")).toBe("false");
    expect(toggle.attributes("aria-controls")).toBe("mobile-site-nav");
  });
  it("opens the navigation menu when clicked", async () => {
    const wrapper = await mountHeader();
    const toggle = wrapper.get('button[aria-label="Toggle navigation menu"]');
    await toggle.trigger("click");
    expect(
      wrapper.find('button[aria-label="Close navigation menu"]').exists(),
    ).toBe(true);
  });
  it("returns focus to the toggle when the close button is activated", async () => {
    const wrapper = await mountHeader();
    const toggle = wrapper.get('button[aria-label="Toggle navigation menu"]');
    await toggle.trigger("click");
    const closeButton = wrapper.get(
      'button[aria-label="Close navigation menu"]',
    );
    await closeButton.trigger("click");
    await new Promise((resolve) => requestAnimationFrame(resolve));
    expect(document.activeElement).toBe(toggle.element);
  });
  it("close navigation menu with escape then focus on toggle", async () => {
    const wrapper = await mountHeader();
    const toggle = wrapper.get('button[aria-label="Toggle navigation menu"]');
    await toggle.trigger("click");
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    await nextTick();
    await new Promise((resolve) => requestAnimationFrame(resolve));
    expect(
      wrapper.find('button[aria-label="Close navigation menu"]').exists(),
    ).toBe(false);
    expect(document.activeElement).toBe(toggle.element);
  });
  it("closes the mobile menu on route change", async () => {
    const wrapper = await mountHeader();
    const toggle = wrapper.get('button[aria-label="Toggle navigation menu"]');
    await toggle.trigger("click");
    const router = useRouter();
    await router.push("/about");
    await flushPromises();
    expect(toggle.attributes("aria-expanded")).toBe("false");
  });
});
