<template>
  <div class="max-w-md mx-auto mt-20">
    <h2 class="text-2xl font-bold mb-4">Forgot Password</h2>

    <form @submit.prevent="submit">
      <input v-model="email" type="email" placeholder="Email"
        class="border p-2 mb-4 w-full" />

      <button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded">
        Send Reset Link
      </button>
    </form>

    <p v-if="message" class="mt-4 text-green-600">{{ message }}</p>
    <p v-if="error" class="mt-4 text-red-600">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const email = ref('')
const message = ref('')
const error = ref('')

const submit = async() => {
  message.value = ''
  error.value = ''

  try {
    const res = await axios.post('http://127.0.0.1:8000/api/password/forgot', { email: email.value })
    message.value = res.data.message
  } catch(err) {
    error.value = err.response?.data?.error || 'Something went wrong'
  }
}
</script>
