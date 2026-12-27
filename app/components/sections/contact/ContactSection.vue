<script setup lang="ts">
import FormField from "~/components/ui/FormField.vue";
import { INFO } from "~/constants/info";
import { contactSchema, type ContactInput } from "~/schemas/contact";
import { toTypedSchema } from "@vee-validate/zod";

const successMessage = ref("");

const { handleSubmit, resetForm } = useForm<ContactInput>({
  validationSchema: toTypedSchema(contactSchema),
});

const validSubmit = handleSubmit(async () => {
  resetForm({ values: { email: "" } });
  successMessage.value = "Your message has been submitted successfully.";
});

function onFormSubmit(event: Event) {
  successMessage.value = "";
  validSubmit(event);
}
</script>

<template>
  <section
    class="relative isolate content-grid justify-items-center mt-intro-mt pb-contact-pb overflow-hidden"
  >
    <div
      class="grid gap-contact-gap w-full max-w-contact lg:max-w-none mx-auto lg:grid-cols-2 lg:gap-3.75"
    >
      <div class="flex flex-col gap-contact-gap-top">
        <div
          class="flex flex-col text-center gap-contact-heading lg:gap-4 lg:text-start"
        >
          <h1 class="text-preset-4 md:text-preset-2">Contact</h1>
          <h2 class="text-preset-5 text-accent-500">Ask us about</h2>
        </div>
        <ul class="grid gap-3 justify-center lg:justify-start">
          <li
            v-for="info in INFO"
            :key="info.description"
            class="flex items-center gap-3"
          >
            <component
              :is="info.icon"
              class="w-9 shrink-0"
              aria-hidden="true"
            />
            <p class="text-preset-6-bold">{{ info.description }}</p>
          </li>
        </ul>
      </div>
      <form
        novalidate
        class="flex flex-col gap-4 items-start"
        @submit.prevent="onFormSubmit"
      >
        <div class="flex flex-col gap-3 w-full">
          <form-field type="text" label="Name" name="name" />
          <form-field type="email" label="Email Address" name="email" />
          <form-field type="text" label="Company Name" name="company" />
          <form-field type="text" label="Title" name="title" />
          <form-field type="textarea" label="Message" name="message" />
        </div>
        <button
          type="submit"
          class="cursor-pointer bg-surface-0 min-h-5.5 py-1 px-4 rounded-full text-brand-900 text-preset-6-semibold lowercase hover:bg-brand-900 hover:text-surface-0 transition-colors"
        >
          Submit
        </button>
        <p v-if="successMessage" class="text-preset-7-semibold" role="status">
          {{ successMessage }}
        </p>
      </form>
    </div>
    <SvgoIcon
      name="icon:bg-pattern-contact-2"
      class="absolute -z-10 h-25 pointer-events-none breakout -grid-right-12.5 -bottom-12.5 md:bottom-0"
      aria-hidden="true"
    />
    <SvgoIcon
      name="icon:bg-pattern-about-2-contact-1"
      class="absolute -z-10 h-25 pointer-events-none breakout -grid-left-12.5 top-0 hidden md:block"
      aria-hidden="true"
    />
  </section>
</template>
