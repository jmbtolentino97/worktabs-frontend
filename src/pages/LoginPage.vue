<script setup lang="ts">
import { ref, onBeforeMount } from 'vue'
import { useToast } from 'vue-toastification'
import { useUserStore } from '@/stores/user'
import { login } from '@/services/api/login'
import router from '@/router/index'
import { get } from '@/services/api/user'
import { AxiosError } from 'axios'

const toast = useToast()
const email = ref('')
const password = ref('')
const isAuthenticating = ref(false)
const isCheckingToken = ref(false)

onBeforeMount(async () => {
  isCheckingToken.value = true
  const toastId = toast('Loading...', { closeOnClick: false, closeButton: false, timeout: false })
  if (useUserStore().getToken()) {
    try {
      await get()
      redirect()
    } catch (err) {
      if (err instanceof AxiosError && (err as AxiosError).response?.status == 401) {
        useUserStore().setToken(null)
        useUserStore().setUser(null)
      }
    }
  }
  toast.dismiss(toastId)
  isCheckingToken.value = false
})

function redirect() {
  router.push('screenshots')
}

async function handleLogin() {
  if (isAuthenticating.value) return

  if (!email.value || !password.value) {
    toast.error('Email and password are required')
    return
  }

  isAuthenticating.value = true
  try {
    const loginData = await login(email.value, password.value)
    const userStore = useUserStore()
    userStore.setUser(loginData.user)
    userStore.setToken(loginData.token)
    redirect()
  } catch {
    toast.error('Incorrect email or password')
  }
  isAuthenticating.value = false
}
</script>

<template>
  <div
    class="font-sans bg-gradient-to-br from-blue-50 to-indigo-50 h-screen flex justify-center items-center"
    :class="{ 'pointer-events-none': isCheckingToken }"
  >
    <div class="w-[1200px] p-8">
      <div class="flex flex-col md:flex-row shadow-xl rounded-2xl overflow-hidden">
        <div class="w-full md:w-1/2 p-10 bg-white flex flex-col justify-center">
          <div class="mb-10">
            <h1 class="text-3xl font-bold mb-2">Welcome</h1>
            <p class="text-gray-600">Please enter your details to sign in</p>
          </div>
          <div class="space-y-6">
            <div>
              <label class="block text-sm font-medium mb-2" for="email">Email</label>
              <input
                v-model="email"
                autocomplete="email"
                @keydown.enter="handleLogin"
                type="email"
                id="email"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                placeholder="Enter your email"
                tabindex="1"
              />
            </div>
            <div>
              <div class="flex justify-between mb-2">
                <label class="block text-sm font-medium" for="password">Password</label>
                <a
                  href="#"
                  class="text-sm text-primary-600 hover:text-primary-800 transition-colors"
                  tabindex="6"
                  >Forgot password?</a
                >
              </div>
              <input
                v-model="password"
                @keydown.enter="handleLogin"
                type="password"
                id="password"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                placeholder="••••••••"
                tabindex="2"
              />
            </div>
            <div class="flex items-center">
              <input
                type="checkbox"
                id="remember"
                class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                tabindex="3"
              />
              <label for="remember" class="ml-2 block text-sm">Remember me for 30 days</label>
            </div>
            <button
              @click="handleLogin"
              class="w-full bg-primary-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-primary-700 transform hover:scale-[1.02] transition-all duration-200 shadow-md hover:shadow-lg"
              tabindex="4"
            >
              Sign in
            </button>
          </div>
          <p class="text-center mt-8">
            Don&#x27;t have an account?
            <a
              href="#"
              class="text-primary-600 font-medium ml-1 hover:text-primary-800 transition-colors"
              tabindex="5"
              >Sign up for free</a
            >
          </p>
        </div>
        <div
          class="hidden md:block md:w-1/2 bg-gradient-to-br from-primary-600 to-indigo-800 p-10 text-white"
        >
          <div class="h-full flex flex-col justify-between">
            <div>
              <h2 class="text-3xl font-bold mb-6">Track time. Boost focus. Deliver results.</h2>
              <p class="text-lg text-primary-100 mb-8">
                Stay productive with a time tracking tool that works silently in the background
                while giving you full control of your day.
              </p>
            </div>
            <div class="space-y-6">
              <div class="flex items-start">
                <span class="material-symbols-outlined p-2 bg-white/20 rounded-full mr-4"
                  >check_circle</span
                >
                <div>
                  <h3 class="font-semibold text-lg">Smart Time Logging</h3>
                  <p class="text-primary-100">
                    Automatically capture your activity without interruptions or distractions.
                  </p>
                </div>
              </div>
              <div class="flex items-start">
                <span class="material-symbols-outlined p-2 bg-white/20 rounded-full mr-4"
                  >shield</span
                >
                <div>
                  <h3 class="font-semibold text-lg">Real-Time Screenshots</h3>
                  <p class="text-primary-100">
                    Get visual proof of work for better transparency and accountability.
                  </p>
                </div>
              </div>
              <div class="flex items-start">
                <span class="material-symbols-outlined p-2 bg-white/20 rounded-full mr-4"
                  >insights</span
                >
                <div>
                  <h3 class="font-semibold text-lg">Insightful Reports</h3>
                  <p class="text-primary-100">
                    Analyze your performance, spot bottlenecks, and improve your workflow.
                  </p>
                </div>
              </div>
            </div>
            <div class="mt-8">
              <div class="flex items-center">
                <div class="flex -space-x-3">
                  <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&amp;cs=tinysrgb&amp;fit=max&amp;fm=jpg&amp;ixid=M3w3MzkyNDZ8MHwxfHNlYXJjaHwxfHx1c2VyJTIwYXZhdGFyfGVufDB8fHx8MTc0NTYxMjY1MHww&amp;ixlib=rb-4.0.3&amp;q=80&amp;w=1080"
                    alt="User avatar"
                    class="w-10 h-10 rounded-full border-2 border-primary-600"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?crop=entropy&amp;cs=tinysrgb&amp;fit=max&amp;fm=jpg&amp;ixid=M3w3MzkyNDZ8MHwxfHNlYXJjaHwyfHx1c2VyJTIwYXZhdGFyfGVufDB8fHx8MTc0NTYxMjY1MHww&amp;ixlib=rb-4.0.3&amp;q=80&amp;w=1080"
                    alt="User avatar"
                    class="w-10 h-10 rounded-full border-2 border-primary-600"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?crop=entropy&amp;cs=tinysrgb&amp;fit=max&amp;fm=jpg&amp;ixid=M3w3MzkyNDZ8MHwxfHNlYXJjaHwzfHx1c2VyJTIwYXZhdGFyfGVufDB8fHx8MTc0NTYxMjY1MHww&amp;ixlib=rb-4.0.3&amp;q=80&amp;w=1080"
                    alt="User avatar"
                    class="w-10 h-10 rounded-full border-2 border-primary-600"
                  />
                </div>
                <p class="ml-7 text-sm">
                  Be among the first to experience a better way to track time and productivity with
                  <span class="font-bold">Worktabs</span>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
