import { expect, test } from "@nuxt/test-utils/playwright";

test("submits valid contact form and clears fields", async ({ page, goto }) => {
  await goto("/contact", { waitUntil: "hydration" });

  const fields = [
    { label: "Name", value: "John Appleseed" },
    { label: "Email Address", value: "john@example.com" },
    { label: "Company Name", value: "Bookmark" },
    { label: "Title", value: "Web Developer" },
    { label: "Message", value: "I would like to work with your team." },
  ];

  for (const { label, value } of fields) {
    await page.getByLabel(label, { exact: true }).fill(value);
  }

  await page.getByRole("button", { name: /submit/i }).click();

  const successStatus = page.locator("form").getByRole("status");

  await expect(successStatus).toContainText(/submitted successfully/i);

  for (const { label } of fields) {
    await expect(page.getByLabel(label, { exact: true })).toHaveValue("");
  }
});
