<script setup lang="ts">
import { ref, computed, watch, onBeforeMount } from 'vue'
import ActivityCalendar from '@/components/ScreenshotsPage/ActivityCalendar.vue'
import AppDropdown from '@/components/AppDropdown.vue'
import GroupedDropdown from '@/components/GroupedDropdown.vue'
import { getProjects } from '@/services/api/project'
import type { Project, User } from '@/../types'
import { useUserStore } from '@/stores/user'
import { formatDate } from '@/utils/date'

onBeforeMount(async () => {
  await loadProjects()
})

const userStore = useUserStore()
const users = ref<User[]>([userStore.getUser()!])
const currentUser = ref(userStore.getUser()!.id)
const userDropdown = computed(() =>
  users.value.map((user) => ({ name: user.name, value: user.id })),
)

const projects = ref<Project[]>([])
const currentProject = ref<number | null>(-1)
const projectDropdown = computed(() => [
  { name: 'All Projects', value: -1 },
  ...projects.value
    .filter((project) => project.tasks && project.tasks.length)
    .map((project) => ({ name: project.name, value: project.id })),
])

const currentTask = ref<number | null>(-1)
const taskDropdown = computed(() => {
  const selectedProject = currentProject.value
  return [
    { category: null, values: [{ name: 'All Tasks', value: -1 }] },
    ...projects.value.reduce(
      (result: { category: string; values: { name: string; value: number }[] }[], project) => {
        if (selectedProject != null && selectedProject != -1 && selectedProject != project.id) {
          return result
        }

        if (project.tasks && project.tasks.length) {
          result.push({
            category: project.name,
            values: project.tasks?.map((task) => ({ name: task.name, value: task.id })),
          })
        }

        return result
      },
      [] as { category: string; values: { name: string; value: number }[] }[],
    ),
  ]
})

const currentDate = ref(new Date())
currentDate.value.setDate(8)

watch(currentProject, () => (currentTask.value = -1))
watch(currentDate, async () => await loadProjects())

async function loadProjects() {
  projects.value = []
  projects.value = await getProjects({
    params: {
      include: ['tasks'],
      includeFilter: {
        tasks: {
          date: {
            from: formatDate(
              new Date(
                currentDate.value.getFullYear(),
                currentDate.value.getMonth(),
                currentDate.value.getDate(),
                0,
                0,
                0,
                0,
              ),
            ),
            to: formatDate(
              new Date(
                currentDate.value.getFullYear(),
                currentDate.value.getMonth(),
                currentDate.value.getDate(),
                23,
                59,
                59,
                59,
              ),
            ),
          },
          active: 1,
        },
      },
    },
  })
}
</script>

<template>
  <div
    class="bg-white p-4 rounded-lg shadow-sm mb-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4"
  >
    <div>
      <label class="block text-sm font-medium text-neutral-700 mb-1">User</label>
      <AppDropdown v-model="currentUser" :options="userDropdown" name="User" />
    </div>
    <div>
      <label class="block text-sm font-medium text-neutral-700 mb-1">Project</label>
      <AppDropdown v-model="currentProject" :options="projectDropdown" name="Project" />
    </div>
    <div>
      <label class="block text-sm font-medium text-neutral-700 mb-1">Task</label>
      <GroupedDropdown v-model="currentTask" :options="taskDropdown" name="Task" />
    </div>
    <div class="md:col-span-3 lg:col-span-1">
      <label class="block text-sm font-medium text-neutral-700 mb-1">&nbsp;</label>
      <button
        class="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center cursor-pointer"
      >
        <span class="material-symbols-outlined mr-2 text-sm"> filter_alt </span>
        Apply Filter
      </button>
    </div>
  </div>
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
    <div class="lg:col-span-2 bg-white rounded-lg shadow-sm p-5">
      <ActivityCalendar v-model="currentDate" />
    </div>
    <div class="bg-white rounded-lg shadow-sm p-5">
      <h2 class="text-lg font-semibold text-neutral-800 mb-4">Activity Summary</h2>
      <div class="space-y-4">
        <div>
          <h3 class="text-neutral-600 font-medium mb-1">Total Work Time</h3>
          <div class="flex items-center">
            <span class="material-symbols-outlined text-primary-600 mr-2">timer</span>
            <span class="text-2xl font-bold">7h 45m</span>
          </div>
        </div>
        <div class="pt-2">
          <h3 class="text-neutral-600 font-medium mb-1">Activity Level</h3>
          <div class="w-full h-3 bg-neutral-200 rounded-full">
            <div class="h-3 bg-primary-500 rounded-full" style="width: 78%"></div>
          </div>
          <div class="flex justify-between mt-1 text-sm">
            <span>78% Active</span> <span>22% Idle</span>
          </div>
        </div>
        <div class="pt-2">
          <h3 class="text-neutral-600 font-medium mb-1">Screenshots Taken</h3>
          <div class="flex items-center">
            <span class="material-symbols-outlined text-primary-600 mr-2">photo_camera</span>
            <span class="text-2xl font-bold">24</span>
          </div>
        </div>
        <div class="pt-2">
          <h3 class="text-neutral-600 font-medium mb-1">Projects Worked On</h3>
          <ul class="space-y-2 mt-2">
            <li class="flex justify-between">
              <span>Website Redesign</span>
              <span class="font-medium">4h 12m</span>
            </li>
            <li class="flex justify-between">
              <span>Mobile App</span>
              <span class="font-medium">2h 33m</span>
            </li>
            <li class="flex justify-between">
              <span>CRM Integration</span>
              <span class="font-medium">1h 00m</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
  <div class="mb-6">
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-xl font-bold text-neutral-800">Desktop Screenshots</h2>
      <div class="text-sm text-neutral-600">
        <span class="font-medium">May 15, 2023</span> · 24 screenshots
      </div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300"
      >
        <div class="relative">
          <img
            src="https://placehold.co/600x400/e9ecef/495057?text=Website+Development+Screenshot"
            alt="Screenshot"
            class="w-full h-48 object-cover"
            keywords="desktop screenshot, code, development, programming"
          />
          <div class="absolute top-2 right-2 bg-white rounded-full p-1 shadow">
            <span class="material-symbols-outlined text-neutral-700">fullscreen</span>
          </div>
        </div>
        <div class="p-4">
          <div class="flex justify-between items-start mb-2">
            <div>
              <h3 class="font-medium text-neutral-800">Frontend Development</h3>
              <p class="text-sm text-neutral-600">Website Redesign</p>
            </div>
            <span class="text-sm font-medium bg-primary-100 text-primary-800 px-2 py-1 rounded"
              >09:15 AM</span
            >
          </div>
        </div>
      </div>
      <div
        class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300"
      >
        <div class="relative">
          <img
            src="https://placehold.co/600x400/e9ecef/495057?text=Figma+Design+Screenshot"
            alt="Screenshot"
            class="w-full h-48 object-cover"
            keywords="desktop screenshot, design, UI, UX, figma"
          />
          <div class="absolute top-2 right-2 bg-white rounded-full p-1 shadow">
            <span class="material-symbols-outlined text-neutral-700">fullscreen</span>
          </div>
        </div>
        <div class="p-4">
          <div class="flex justify-between items-start mb-2">
            <div>
              <h3 class="font-medium text-neutral-800">UI Design</h3>
              <p class="text-sm text-neutral-600">Website Redesign</p>
            </div>
            <span class="text-sm font-medium bg-primary-100 text-primary-800 px-2 py-1 rounded"
              >10:22 AM</span
            >
          </div>
        </div>
      </div>
      <div
        class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300"
      >
        <div class="relative">
          <img
            src="https://placehold.co/600x400/e9ecef/495057?text=Database+Design+Screenshot"
            alt="Screenshot"
            class="w-full h-48 object-cover"
            keywords="desktop screenshot, database, SQL, development"
          />
          <div class="absolute top-2 right-2 bg-white rounded-full p-1 shadow">
            <span class="material-symbols-outlined text-neutral-700">fullscreen</span>
          </div>
        </div>
        <div class="p-4">
          <div class="flex justify-between items-start mb-2">
            <div>
              <h3 class="font-medium text-neutral-800">Backend Integration</h3>
              <p class="text-sm text-neutral-600">Website Redesign</p>
            </div>
            <span class="text-sm font-medium bg-primary-100 text-primary-800 px-2 py-1 rounded"
              >11:05 AM</span
            >
          </div>
          <div class="flex items-center text-sm text-neutral-600">
            <span>Duration: 15 minutes</span>
          </div>
        </div>
      </div>
      <div
        class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300"
      >
        <div class="relative">
          <img
            src="https://placehold.co/600x400/e9ecef/495057?text=Code+Review+Screenshot"
            alt="Screenshot"
            class="w-full h-48 object-cover"
            keywords="desktop screenshot, code review, development, pull request"
          />
          <div class="absolute top-2 right-2 bg-white rounded-full p-1 shadow">
            <span class="material-symbols-outlined text-neutral-700">fullscreen</span>
          </div>
        </div>
        <div class="p-4">
          <div class="flex justify-between items-start mb-2">
            <div>
              <h3 class="font-medium text-neutral-800">Code Review</h3>
              <p class="text-sm text-neutral-600">Website Redesign</p>
            </div>
            <span class="text-sm font-medium bg-primary-100 text-primary-800 px-2 py-1 rounded"
              >01:30 PM</span
            >
          </div>
        </div>
      </div>
      <div
        class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300"
      >
        <div class="relative">
          <img
            src="https://placehold.co/600x400/e9ecef/495057?text=Testing+Screenshot"
            alt="Screenshot"
            class="w-full h-48 object-cover"
            keywords="desktop screenshot, testing, QA, debugging"
          />
          <div class="absolute top-2 right-2 bg-white rounded-full p-1 shadow">
            <span class="material-symbols-outlined text-neutral-700">fullscreen</span>
          </div>
        </div>
        <div class="p-4">
          <div class="flex justify-between items-start mb-2">
            <div>
              <h3 class="font-medium text-neutral-800">Testing</h3>
              <p class="text-sm text-neutral-600">Website Redesign</p>
            </div>
            <span class="text-sm font-medium bg-primary-100 text-primary-800 px-2 py-1 rounded"
              >02:45 PM</span
            >
          </div>
        </div>
      </div>
      <div
        class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300"
      >
        <div class="relative">
          <img
            src="https://placehold.co/600x400/e9ecef/495057?text=Documentation+Screenshot"
            alt="Screenshot"
            class="w-full h-48 object-cover"
            keywords="desktop screenshot, documentation, writing, markdown"
          />
          <div class="absolute top-2 right-2 bg-white rounded-full p-1 shadow">
            <span class="material-symbols-outlined text-neutral-700">fullscreen</span>
          </div>
        </div>
        <div class="p-4">
          <div class="flex justify-between items-start mb-2">
            <div>
              <h3 class="font-medium text-neutral-800">Documentation</h3>
              <p class="text-sm text-neutral-600">Website Redesign</p>
            </div>
            <span class="text-sm font-medium bg-primary-100 text-primary-800 px-2 py-1 rounded"
              >04:10 PM</span
            >
          </div>
        </div>
      </div>
    </div>
    <div class="flex justify-center mt-6"></div>
  </div>
</template>
