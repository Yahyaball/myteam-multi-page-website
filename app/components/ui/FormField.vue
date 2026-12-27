<script setup lang="ts">
defineOptions({
  inheritAttrs: false,
});

const props = defineProps<{
  type: "text" | "password" | "email" | "tel" | "url" | "textarea";
  name: string;
  label: string;
}>();

const { value, errorMessage, handleBlur, handleChange } = useField<string>(
  () => props.name,
  undefined,
  { validateOnValueUpdate: false, initialValue: "" },
);

const id = useId();
</script>

<template>
  <div class="group gap-1.5 flex flex-col">
    <label :for="id" class="sr-only">{{ label }}</label>
    <component
      :is="type === 'textarea' ? 'textarea' : 'input'"
      :id="id"
      :value="value"
      :name="name"
      v-bind="$attrs"
      :type="type === 'textarea' ? undefined : type"
      :aria-invalid="Boolean(errorMessage)"
      :aria-describedby="`${id}-error`"
      :placeholder="label"
      :rows="type === 'textarea' ? 3 : undefined"
      class="px-2 pb-1.5 border-b w-full border-surface-0 text-preset-7-semibold placeholder:text-surface-0/60 aria-invalid:placeholder:text-accent-500/60 aria-invalid:border-accent-500"
      @blur="handleBlur($event, true)"
      @input="handleChange"
    />
    <span
      :id="`${id}-error`"
      class="text-accent-500 text-2xs font-bold italic px-2 group-not-has-aria-invalid:sr-only"
      >{{ errorMessage }}</span
    >
  </div>
</template>
