<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { getActiveDays } from '@/services/api/screenshot'

onMounted(() => {
  loadActiveDays()
})

const loading = ref(false)
const selectedDate = defineModel<Date>()
const currentDate = ref(selectedDate.value!)
const currentYear = computed(() => currentDate.value.getFullYear())
const currentMonth = computed(() => currentDate.value.getMonth())
const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const activeDays = ref<Date[]>([])

const daysInMonth = computed(() => {
  const year = currentYear.value
  const month = currentMonth.value
  return new Date(year, month + 1, 0).getDate()
})

const firstDayOfMonth = computed(() => {
  const year = currentYear.value
  const month = currentMonth.value
  return new Date(year, month, 1).getDay()
})

const monthName = computed(() => currentDate.value.toLocaleString('default', { month: 'long' }))

function prevMonth() {
  const date = new Date(currentDate.value)
  date.setMonth(date.getMonth() - 1)
  currentDate.value = date
  loadActiveDays()
}

function nextMonth() {
  const date = new Date(currentDate.value)
  date.setMonth(date.getMonth() + 1)
  currentDate.value = date
  loadActiveDays()
}

function selectDate(day: number) {
  if (loading.value) return

  selectedDate.value = new Date(currentYear.value, currentMonth.value, day)
}

function isDayActive(day: number) {
  const date = new Date(currentYear.value, currentMonth.value, day)
  return activeDays.value.some(
    (activeDay) =>
      activeDay.getFullYear() === date.getFullYear() &&
      activeDay.getMonth() === date.getMonth() &&
      activeDay.getDate() === date.getDate(),
  )
}

async function loadActiveDays() {
  loading.value = true
  const startDate = new Date(currentYear.value, currentMonth.value, 1, 0, 0, 0, 0)
  const endDate = new Date(currentYear.value, currentMonth.value + 1, 0, 23, 59, 59, 999)
  activeDays.value = await getActiveDays(startDate, endDate)
  loading.value = false
}
</script>

<template>
  <div
    class="flex justify-between items-center mb-4"
    :class="{ 'pointer-events-none opacity-40': loading }"
  >
    <h2 v-if="loading" class="text-lg font-semibold text-neutral-800">Loading...</h2>
    <h2 v-else class="text-lg font-semibold text-neutral-800">Activity Calendar</h2>
    <div class="flex space-x-2">
      <button @click="prevMonth" class="p-1 rounded hover:bg-neutral-100">
        <span class="material-symbols-outlined">chevron_left</span>
      </button>
      <span class="font-medium">{{ monthName }} {{ currentYear }}</span>
      <button @click="nextMonth" class="p-1 rounded hover:bg-neutral-100">
        <span class="material-symbols-outlined">chevron_right</span>
      </button>
    </div>
  </div>
  <div class="grid grid-cols-7 gap-1 text-center">
    <div v-for="day in daysOfWeek" :key="day" class="text-sm font-medium text-neutral-600 py-2">
      {{ day }}
    </div>
    <div
      v-for="blank in firstDayOfMonth"
      :key="'b' + blank"
      class="text-center py-2 text-neutral-400"
    ></div>

    <template v-for="day in daysInMonth" :key="day">
      <div
        @click="selectDate(day)"
        class="text-center py-2 cursor-pointer rounded-full"
        :class="{
          'bg-primary-100 relative': isDayActive(day),
          'bg-primary-500 text-white':
            selectedDate?.getFullYear() == currentYear &&
            selectedDate?.getMonth() == currentMonth &&
            selectedDate?.getDate() == day,
        }"
      >
        {{ day }}
        <span
          v-if="isDayActive(day)"
          class="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary-500 rounded-full"
        ></span>
      </div>
    </template>
  </div>
  <div class="mt-4 flex items-center text-sm text-neutral-600">
    <span class="w-3 h-3 bg-primary-500 rounded-full inline-block mr-2"></span>
    <span>Selected day</span>
    <span class="w-3 h-3 bg-primary-100 rounded-full inline-block ml-4 mr-2"></span>
    <span>Has activity</span>
  </div>
</template>
