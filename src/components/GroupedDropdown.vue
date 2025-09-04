<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

type Value = {
  name: string
  value: string | number
}

type Option = {
  category: string | null
  values: Value[]
}

const props = defineProps<{
  options: Option[]
  name: string
}>()

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})

const selectedValue = defineModel<string | number | null>()
const selectedOption = computed(() => {
  for (const option of props.options) {
    for (const value of option.values) {
      if (selectedValue.value == value.value) {
        return value
      }
    }
  }

  return null
})

function selectOption(value: Value) {
  selectedValue.value = value.value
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
      <div v-for="(option, index) in options" :key="index" class="py-1 max-h-48 overflow-y-auto">
        <div class="text-xs font-semibold text-neutral-500 px-3 py-1">{{ option.category }}</div>
        <div class="mt-1">
          <template v-for="value in option.values" :key="value.value">
            <a
              @click="selectOption(value)"
              href="#"
              class="block px-4 py-2 text-sm hover:bg-primary-50 hover:text-primary-700"
              :class="{ 'bg-primary-50 text-primary-700': value.value == selectedValue }"
            >
              {{ value.name }}
            </a>
          </template>
        </div>
      </div>
    </div>
  </details>
</template>
