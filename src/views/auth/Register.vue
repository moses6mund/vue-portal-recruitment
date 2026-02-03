<template>
    <div class="min-h-screen flex items-center justify-center bg-gray-100">
        <div class="w-full max-w-md bg-white shadow-lg rounded-lg p-6">

            <h2 class="text-2xl font-bold text-center text-indigo-600 mb-6">
                Create Account
            </h2>

            <form @submit.prevent="submit" class="space-y-4">

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                        Username
                    </label>
                    <input v-model="form.name" type="text" placeholder="Enter username"
                        class="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required />
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                        Email
                    </label>
                    <input v-model="form.email" type="email" placeholder="Enter email"
                        class="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required />
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                        Password
                    </label>
                    <input v-model="form.password" type="password" placeholder="Enter password"
                        class="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required />
                </div>

                <button type="submit"
                    class="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition font-semibold">
                    Register
                </button>

            </form>
            <div> {{ errors }}</div>

            <p class="text-center text-sm text-gray-600 mt-4">
                Already have an account?
                <RouterLink to="/login" class="text-indigo-600 hover:underline">
                    Login
                </RouterLink>
            </p>
        </div>
    </div>
</template>

<script setup>
import { reactive } from 'vue'
import { RouterLink } from 'vue-router'
import useAuth from '@/composables/auth'

const { register,errors } = useAuth()

const form = reactive({
    name: '',
    email: '',
    password: ''
})

const submit = async () => {
    await register(form)
}
</script>
