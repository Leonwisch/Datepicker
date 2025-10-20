<script setup lang="ts">
const props = withDefaults(defineProps<IconProps>(), {
  size: "md",
  flag: false,
  class: "",
});

const iconClasses = computed(() => [
  {
    "h-3 w-3": props.size === "xs",
    "h-4 w-4": props.size === "sm",
    "h-6 w-6": props.size === "md",
    "h-8 w-8": props.size === "lg",
    "h-10 w-10": props.size === "xl",
    "h-12 w-12": props.size === "2xl",
    "h-16 w-16": props.size === "3xl",
    "h-20 w-20": props.size === "4xl",
    "h-24 w-24": props.size === "5xl",
    "h-32 w-32": props.size === "6xl",
  },
  props.class,
]);

type IconProps = {
  icon?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl" | "custom";
  flag?: boolean;
  class?: string | Record<string, boolean>;
};
</script>

<template>
  <NuxtIcon v-if="icon" :name="icon" :class="iconClasses" />
</template>
