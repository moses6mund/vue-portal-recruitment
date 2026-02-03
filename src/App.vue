<script setup>
import { RouterView, useRouter, useRoute } from 'vue-router'
import { watchEffect } from 'vue'

const router = useRouter()
const route = useRoute()
 // the logic is now verbose
function isTokenExpired(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1])) // method atob(...) is used for base64, token.split('.') its split the payload ['header','payload','signature'] and  [1] grab the the payload
    console.log(new Date(payload.exp * 1000))
    return payload.exp * 1000 < Date.now() // timestamp comparison , never use the  'expired_in' from the response i.e duration
    
  } catch (e) {
    return true
  }
}

function logout() {
  localStorage.removeItem('user')
  localStorage.removeItem('token')
  router.push({ name: 'login' })
}

watchEffect(() => {
  const token = localStorage.getItem('token')

  if (!token || isTokenExpired(token)) {
    if (route.name !== 'login' && route.name !== 'Register') {
      logout()
    }
  }
})
</script>

<template>
  <main>
    <RouterView />
  </main>
</template>
