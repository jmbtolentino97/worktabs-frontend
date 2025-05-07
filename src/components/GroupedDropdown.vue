<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})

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
      <span>Select Data Category</span>
      <span class="material-symbols-outlined text-neutral-500">expand_more</span>
    </summary>
    <div
      class="absolute left-0 mt-1 w-full bg-white border border-neutral-200 rounded-md shadow-lg z-10 max-h-[460px]"
    >
      <div class="py-1 max-h-48 overflow-y-auto">
        <div class="text-xs font-semibold text-neutral-500 px-3 py-1">Project 1</div>
        <div class="mt-1">
          <a
            href="#"
            class="block px-4 py-2 text-sm hover:bg-primary-50 hover:text-primary-700 bg-primary-50 text-primary-700"
          >
            Option 1
          </a>

          <a href="#" class="block px-4 py-2 text-sm hover:bg-primary-50 hover:text-primary-700">
            Option 2
          </a>

          <a href="#" class="block px-4 py-2 text-sm hover:bg-primary-50 hover:text-primary-700">
            Option 3
          </a>
        </div>
      </div>
      <div class="border-t border-neutral-200 py-1 max-h-48 overflow-y-auto">
        <div class="text-xs font-semibold text-neutral-500 px-3 py-1">Project 2</div>
        <div class="mt-1">
          <a
            href="#"
            class="block px-4 py-2 text-sm hover:bg-primary-50 hover:text-primary-700 bg-primary-50 text-primary-700"
          >
            Option 1
          </a>

          <a href="#" class="block px-4 py-2 text-sm hover:bg-primary-50 hover:text-primary-700">
            Option 2
          </a>

          <a href="#" class="block px-4 py-2 text-sm hover:bg-primary-50 hover:text-primary-700">
            Option 3
          </a>
        </div>
      </div>
      <div class="border-t border-neutral-200 py-1 max-h-48 overflow-y-auto">
        <div class="text-xs font-semibold text-neutral-500 px-3 py-1">Project 3</div>
        <div class="mt-1">
          <a
            href="#"
            class="block px-4 py-2 text-sm hover:bg-primary-50 hover:text-primary-700 bg-primary-50 text-primary-700"
          >
            Option 1
          </a>

          <a href="#" class="block px-4 py-2 text-sm hover:bg-primary-50 hover:text-primary-700">
            Option 2
          </a>

          <a href="#" class="block px-4 py-2 text-sm hover:bg-primary-50 hover:text-primary-700">
            Option 3
          </a>
        </div>
      </div>
    </div>
  </details>
</template>
