<template>
  <div class="max-w-md mx-auto mt-20">
    <h2 class="text-2xl font-bold mb-4">Reset Password</h2>

    <form @submit.prevent="submit">
      <input v-model="password" type="password" placeholder="New Password"
        class="border p-2 mb-2 w-full" />
      <input v-model="password_confirmation" type="password" placeholder="Confirm Password"
        class="border p-2 mb-4 w-full" />

      <button type="submit" class="bg-green-500 text-white px-4 py-2 rounded">
        Reset Password
      </button>
    </form>

    <p v-if="message" class="mt-4 text-green-600">{{ message }}</p>
    <p v-if="error" class="mt-4 text-red-600">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const router = useRouter()

const token = ref('')
const email = ref('')
const password = ref('')
const password_confirmation = ref('')

const message = ref('')
const error = ref('')

onMounted(() => {
  token.value = route.query.token
  email.value = route.query.email
})

const submit = async() => {
  message.value = ''
  error.value = ''

  try {
    const res = await axios.post('http://127.0.0.1:8000/api/password/reset', {
      token: token.value,
      email: email.value,
      password: password.value,
      password_confirmation: password_confirmation.value
    })

    message.value = res.data.message
    setTimeout(() => router.push('/login'), 2000)
  } catch(err) {
    error.value = err.response?.data?.error || 'Something went wrong'
  }
}
</script>
