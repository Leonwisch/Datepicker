<script setup lang="ts">
import { ref, computed, watch } from "vue";

import VueDatePicker from "@vuepic/vue-datepicker";
import "@vuepic/vue-datepicker/dist/main.css";

import Icon from "@/components/icons/icon.vue";
import { useDateFormat } from "@vueuse/core";

const props = withDefaults(defineProps<DatepickerProps>(), {
  label: "",
  placeholder: " ",
  disabled: false,
  invalid: false,
  prefixIcon: undefined,
  suffixIcon: undefined,
  position: "left",
  mode: "date",
  minDate: undefined,
  maxDate: undefined,
  range: false,
  textInput: true,
});

const slots = defineSlots();
const emit = defineEmits();

/**
 * Determine the actual ID of the datepicker element.
 */
const dateId = computed(() => {
  const randomString = crypto.randomUUID();
  return `datepicker-${randomString}`;
});

/**
 * Determine the icon to be used for the datepicker.
 */
const modeIcon = computed(() => {
  if (props.prefixIcon) return props.prefixIcon;

  return props.mode === "date"
    ? "calendar-event-line"
    : props.mode === "time"
    ? "time-line"
    : props.mode === "datetime"
    ? "calendar-event-line"
    : undefined;
});

const modeAttributes = computed(() => ({
  is24hr: props.mode === "time" || props.mode === "datetime",
}));

/**
 * The classes which are applied to the wrapper around the label and input.
 */
const wrapperClasses = computed(() => ({
  "relative flex border overflow-hidden rounded-md": true,

  // Label
  "h-14": props.label,
  "h-7": !props.label,

  // Disabled
  "bg-bgr-100 text-txt-400 cursor-not-allowed": props.disabled,
  "bg-bgr text-txt": !props.disabled,

  // Validation
  "border-red-600 border-4": props.invalid,
  "border-grey-500": !props.invalid,
}));

/**
 * The classes which are applied to the prefix and suffix icons.
 */
const iconClasses = computed(() => ({
  "text-txt-300": true,

  "w-7 h-7 mx-3": props.label,
  "w-3 h-3 mx-1": !props.label,
}));

/**
 * The classes which are applied to the input element.
 */
const inputClasses = computed(() => {
  const hasPrefix = Boolean(modeIcon.value) || Boolean(slots.prefix);
  const hasSuffix = Boolean(props.suffixIcon) || Boolean(slots.suffix);

  return {
    "input w-full h-full truncate leading-5 inline-block bg-transparent border-0 focus:ring-0 focus-visible:outline-none":
      true,

    // Label
    "pt-6": props.label,

    // Prefix and suffix padding
    "pl-0": hasPrefix,
    "pl-4": !hasPrefix,

    "pr-0": hasSuffix,

    // Text alignment
    "text-left": props.position === "left",
    "text-center": props.position === "center",
    "text-right": props.position === "right",

    // Disabled
    "cursor-not-allowed": props.disabled,
  };
});

/**
 * The classes which are applied to the label element.
 */
const labelClasses = computed(() => {
  const hasPrefix = Boolean(modeIcon.value) || Boolean(slots.prefix);

  return {
    "absolute text-txt text-ellipsis overflow-hidden whitespace-no-wrap select-none pointer-events-none transition-all":
      true,

    // Position
    "text-sm top-[1.125rem]": props.placeholder === " ",
    "left-0": hasPrefix,
    "left-4": !hasPrefix,

    "text-xs top-2.5": props.placeholder !== " ",
  };
});

const updateValue = (value: Date | null) => {
  console.log("Selected date:", value);
  emit("update:modelValue", value);
};

/**
 * The props which can be passed to the `Datepicker` component.
 */
interface DatepickerProps {
  modelValue: Date | null;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  prefixIcon?: string;
  suffixIcon?: string;
  readonly?: boolean;
  position?: "left" | "center" | "right";
  mode?: "date" | "time" | "datetime";
  minDate?: Date;
  maxDate?: Date;
  range?: boolean;
  textInput?: boolean;
}

const minDateAsDate = computed(() => {
  if (!props.minDate) return "";
  return typeof props.minDate === "string" ? new Date(props.minDate) : props.minDate;
});

const maxDateAsDate = computed(() => {
  if (!props.maxDate) return "";
  return typeof props.maxDate === "string" ? new Date(props.maxDate) : props.maxDate;
});


const dateButFormatted = computed(() => {
  if (props.range) {
    if (!props.modelValue) {
      return "";
    }

    if (props.mode === "datetime") {
      // @ts-ignore
      const startDate = useDateFormat(props.modelValue[0],"DD.MM.YYYY HH:mm" ).value;
      // @ts-ignore
      const endDate = useDateFormat( props.modelValue[1],"DD.MM.YYYY HH:mm" ).value;
      return props.range ? `${startDate} → ${endDate}` : startDate;
    } else if (props.mode === "time") {
      // @ts-ignore
      const startDate = useDateFormat(props.modelValue[0], "HH:mm").value;
      // @ts-ignore
      const endDate = useDateFormat(props.modelValue[1], "HH:mm").value;
      return props.range ? `${startDate} → ${endDate}` : startDate;
    } else if (props.mode === "date") {
      // @ts-ignore
      const startDate = useDateFormat(props.modelValue[0], "DD.MM.YYYY").value;
      // @ts-ignore
      const endDate = useDateFormat(props.modelValue[1], "DD.MM.YYYY").value;
      return props.range ? `${startDate} → ${endDate}` : startDate;
    }
  }

  // Only single date
  if (!props.modelValue) {
    return "";
  }
  if (props.mode === "datetime") {
    // @ts-ignore
    return useDateFormat(props.modelValue, "DD.MM.YYYY HH:mm").value;
  } else if (props.mode === "time") {
    // @ts-ignore
    return useDateFormat(props.modelValue, "HH:mm").value;
  } else if (props.mode === "date") {
    // @ts-ignore
    return useDateFormat(props.modelValue, "DD.MM.YYYY").value;
  }
});
</script>

<template>
  <VueDatePicker
    v-bind="modeAttributes"
    :model-value="modelValue"
    :mode="mode"
    title-position="left"
    :range="range"
    :min-date="minDateAsDate"
    :max-date="maxDateAsDate"
    :text-input = "textInput"
    @update:model-value="updateValue"
  >
    <template #trigger>
      <div :class="wrapperClasses">
        <slot name="prefix">
          <div class="flex items-center justify-center">
            <Icon v-if="modeIcon" :icon="modeIcon" :class="iconClasses" />
          </div>
        </slot>

        <div class="relative flex-1">
          <input
            type="text"
            :id="dateId"
            :placeholder="placeholder"
            :disabled="disabled"
            :class="inputClasses"
            :value="dateButFormatted"
          />

          <label v-if="label" :class="labelClasses" :for="dateId">
            {{ label }}
          </label>
        </div>

        <slot name="suffix">
          <div class="flex items-center justify-center">
            <Icon v-if="suffixIcon" :icon="suffixIcon" :class="iconClasses" />
          </div>
        </slot>
      </div>
    </template>
  </VueDatePicker>
</template>
