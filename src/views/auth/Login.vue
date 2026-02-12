<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <div class="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
      <h2 class="text-2xl font-bold text-center text-indigo-600 mb-6">Login</h2>
      <form @submit.prevent="submit" class="space-y-4">
        <div>
          <label for="email" class="block text-gray-700 font-medium mb-1">Email</label>
          <input
            v-model="form.email"
            type="text"
            id="email"
            placeholder="your@example.com"
            class="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            required
          />
        </div>
        <div>
          <label for="password" class="block text-gray-700 font-medium mb-1">Password</label>
          <input
            v-model="form.password"
            type="password"
            id="password"
            placeholder="Enter your password"
            class="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            required
          />
        </div>
        <div>
          <button
            type="submit"
            :disabled="isLoginDisabled || loading"
            class="w-full flex items-center justify-center gap-2
                   bg-indigo-600 text-white py-2 px-4 rounded-md
                   hover:bg-indigo-700 transition
                   disabled:bg-indigo-300 disabled:cursor-not-allowed"
          >
            <svg v-if="loading" class="w-5 h-5 animate-spin text-white" xmlns="http://www.w3.org/2000/svg"
                 fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
            </svg>

            <span v-if="!loading">Login</span>
            <span v-else>Logging in...</span>
          </button>
        </div>

      </form>
      <p class="mt-4 text-sm text-gray-500 text-center">
        Don't have an account?
        <router-link to="/register" class="text-indigo-600 hover:underline">Register</router-link>
      </p>
      <p class="mt-2 text-sm text-gray-500 text-center">
        <RouterLink :to="{ name: 'ForgotPassword' }" class="text-indigo-600 hover:underline">
          Forgot password
        </RouterLink>
      </p>
    </div>
    <div
      v-if="showModal"
      @click.self="showModal = false"
      class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
    >
      <div class="bg-white rounded-lg shadow-lg p-6 w-80 text-center animate-fadeIn">
        <h3 class="text-lg font-semibold text-red-600 mb-4">Login Failed</h3>
        <p class="text-gray-600 mb-6">{{ errorMessage }}</p>
        <button
          @click="showModal = false"
          class="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
        >
          OK
        </button>
      </div>
    </div>

  </div>
</template>

<script setup>
import useAuth from '@/composables/auth'
import { ref, reactive, computed } from 'vue'
import { RouterLink } from 'vue-router'

const { login } = useAuth()

const form = reactive({
  email: '',
  password: ''
})


const loading = ref(false)
const errorMessage = ref('')
const showModal = ref(false)

const isLoginDisabled = computed(() => !form.email || !form.password)


const submit = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    const res = await login(form)
    console.log('Logged in:', res)
  } catch (err) {
    if (err.response && err.response.status === 401) {
      errorMessage.value = err.response.data.error || 'Invalid email or password'
    } else {
      errorMessage.value = 'Invalid Email or Password. Please try again.'
    }
    showModal.value = true
    form.password = '' 
    console.error(err)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
.animate-fadeIn {
  animation: fadeIn 0.2s ease-out forwards;
}
</style>
