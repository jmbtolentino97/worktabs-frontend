<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})

type Option = {
  name: string
  value: string | number
}

const props = defineProps<{
  options: Option[]
  name: string
}>()

const selectedValue = defineModel<string | number | null>()
const selectedOption = computed(() =>
  props.options.find((option) => option.value == selectedValue.value),
)

function selectOption(option: Option) {
  selectedValue.value = option.value
}

const dropdown = ref<HTMLDetailsElement | null>(null)
const handleClickOutside = () => {
  if (dropdown.value) {
    dropdown.value.open = false
  }
}
</script>

<template>
  <details ref="dropdown" class="relative w-full">
    <summary
      class="flex justify-between items-center w-full bg-neutral-50 border border-neutral-200 rounded-md px-3 py-2 cursor-pointer list-none"
    >
      <span v-if="selectedOption != undefined">{{ selectedOption.name }}</span>
      <span v-else>Select {{ name }}</span>
      <span class="material-symbols-outlined text-neutral-500">expand_more</span>
    </summary>
    <div
      class="absolute left-0 mt-1 w-full bg-white border border-neutral-200 rounded-md shadow-lg z-10 max-h-[460px]"
    >
      <div class="py-1 max-h-48 overflow-y-auto">
        <a
          v-for="option in options"
          :key="option.value"
          @click="selectOption(option)"
          href="#"
          class="block px-4 py-2 text-sm hover:bg-primary-50 hover:text-primary-700"
          :class="{ 'bg-primary-50 text-primary-700': option.value == selectedValue }"
        >
          {{ option.name }}
        </a>
      </div>
    </div>
  </details>
</template>
