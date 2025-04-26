<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = ref('')
const password = ref('')
const rememberMe = ref(false)

const handleLogin = () => {
  // Here you will eventually call your API for real authentication
  console.log('Logging in with', email.value, password.value, rememberMe.value)

  // After successful login, route to dashboard
  router.push('/dashboard')
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="bg-white p-10 rounded-lg shadow-lg w-full max-w-md">
      <!-- Logo -->
      <div class="flex justify-center mb-8">
        <img src="../assets/logo.svg" alt="Worktabs Logo" class="h-12" />
      </div>

      <!-- Login Form -->
      <form @submit.prevent="handleLogin" class="space-y-6">
        <div>
          <label class="block text-gray-700 text-sm mb-2" for="email"> Email Address </label>
          <input
            v-model="email"
            id="email"
            type="email"
            required
            placeholder="you@example.com"
            class="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label class="block text-gray-700 text-sm mb-2" for="password"> Password </label>
          <input
            v-model="password"
            id="password"
            type="password"
            required
            placeholder="••••••••"
            class="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div class="flex items-center justify-between">
          <label class="flex items-center">
            <input
              v-model="rememberMe"
              type="checkbox"
              class="h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300 rounded"
            />
            <span class="ml-2 text-sm text-gray-600">Remember me</span>
          </label>
          <a href="#" class="text-sm text-blue-500 hover:underline"> Forgot password? </a>
        </div>

        <div>
          <button
            type="submit"
            class="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded shadow-md transition duration-200"
          >
            Login
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
