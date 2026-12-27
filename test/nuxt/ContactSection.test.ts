import { mountSuspended } from "@nuxt/test-utils/runtime";
import { enableAutoUnmount, type VueWrapper } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ContactSection from "~/components/sections/contact/ContactSection.vue";

enableAutoUnmount(afterEach);

describe("ContactSection", () => {
  let wrapper: VueWrapper;

  beforeEach(async () => {
    wrapper = await mountSuspended(ContactSection);
  });

  const fields = [
    { selector: 'input[name="name"]', value: "John Appleseed" },
    { selector: 'input[name="email"]', value: "john@example.com" },
    { selector: 'input[name="company"]', value: "Bookmark" },
    { selector: 'input[name="title"]', value: "Web Developer" },
    {
      selector: 'textarea[name="message"]',
      value: "I would like to work with your team.",
    },
  ];

  async function fillForm(overrides: Record<string, string> = {}) {
    for (const { selector, value } of fields) {
      await wrapper.get(selector).setValue(overrides[selector] ?? value);
    }
  }

  const requiredFields = fields.map(({ selector }) => selector);

  const emailSelector = 'input[name="email"]';

  it("clears every field and announces success after a valid submit", async () => {
    await fillForm();

    await wrapper.get("form").trigger("submit");

    await vi.waitFor(() => {
      const status = wrapper.find('[role="status"]');
      expect(status.exists()).toBe(true);
      expect(status.text()).toContain("submitted successfully");
    });

    for (const { selector } of fields) {
      const el = wrapper.get(selector).element as
        HTMLInputElement | HTMLTextAreaElement;
      expect(el.value).toBe("");
    }
  });

  it("show required errors for empty submit", async () => {
    await wrapper.get("form").trigger("submit");
    await vi.waitFor(() => {
      expect(wrapper.get('input[name="name"]').attributes("aria-invalid")).toBe(
        "true",
      );
    });
    for (const selector of requiredFields) {
      const control = wrapper.get(selector);
      expect(control.attributes("aria-invalid")).toBe("true");
      const errorId = control.attributes("aria-describedby");
      expect(errorId).toBeTruthy();
      expect(wrapper.get(`#${errorId}`).text()).toBe("This field is required");
    }

    expect(wrapper.find('[role="status"]').exists()).toBe(false);
  });

  it("shows the email format error on invalid email submit", async () => {
    await fillForm({ [emailSelector]: "not-an-email" });
    await wrapper.get("form").trigger("submit");

    const email = wrapper.get(emailSelector);
    await vi.waitFor(() => {
      expect(email.attributes("aria-invalid")).toBe("true");
    });

    const errorId = email.attributes("aria-describedby");
    expect(wrapper.get(`#${errorId}`).text()).toBe(
      "Please use a valid email address",
    );

    for (const selector of requiredFields.filter((s) => s !== emailSelector)) {
      const control = wrapper.get(selector);
      expect(control.attributes("aria-invalid")).toBe("false");
      expect(
        wrapper.get(`#${control.attributes("aria-describedby")}`).text(),
      ).toBe("");
    }

    expect(wrapper.find('[role="status"]').exists()).toBe(false);
  });
  it("clears the email error after the email is corrected", async () => {
    await fillForm({ [emailSelector]: "not-an-email" });
    await wrapper.get("form").trigger("submit");

    const email = wrapper.get(emailSelector);
    await vi.waitFor(() => {
      expect(email.attributes("aria-invalid")).toBe("true");
    });

    await email.setValue("john@example.com");

    await vi.waitFor(() => {
      expect(email.attributes("aria-invalid")).toBe("false");
      const errorId = email.attributes("aria-describedby");
      expect(wrapper.get(`#${errorId}`).text()).toBe("");
    });

    expect(wrapper.find('[role="status"]').exists()).toBe(false);
  });
});
