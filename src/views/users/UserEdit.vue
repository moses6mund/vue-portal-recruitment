<template>
  <div class="max-w-2xl mx-auto mt-12 px-4">
    <div class="rounded-lg border border-gray-200 bg-white shadow-sm">
      <div class="border-b px-6 py-4">
        <h2 class="text-lg font-semibold text-gray-800">Edit User</h2>
      </div>
      <div v-if="loading" class="text-center py-10">
        Loading user...
      </div>
      <div v-else-if="!userExists" class="text-center py-10 text-red-600">
        User not found.
      </div>
      <form v-else @submit.prevent="submit" class="space-y-6 px-6 py-6">
        <div>
          <label class="block text-sm font-medium text-gray-700">Name</label>
          <input
            v-model="form.name"
            type="text"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm
                   focus:border-indigo-500 focus:ring-indigo-500"
            placeholder="Enter name"
          />
          <p v-if="errors.name" class="mt-1 text-sm text-red-600">
            {{ errors.name[0] }}
          </p>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Email</label>
          <input
            v-model="form.email"
            type="email"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm
                   focus:border-indigo-500 focus:ring-indigo-500"
            placeholder="Enter email"
          />
          <p v-if="errors.email" class="mt-1 text-sm text-red-600">
            {{ errors.email[0] }}
          </p>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Password</label>
          <input
            v-model="form.password"
            type="password"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm
                   focus:border-indigo-500 focus:ring-indigo-500"
            placeholder="Enter new password (leave blank to keep current)"
          />
          <p v-if="errors.password" class="mt-1 text-sm text-red-600">
            {{ errors.password[0] }}
          </p>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Role</label>
          <select
            v-model="form.roles"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm
                   focus:border-indigo-500 focus:ring-indigo-500"
          >
            <option disabled value="">Select a role</option>
            <option v-for="role in availableRoles" :key="role" :value="role">
              {{ role }}
            </option>
          </select>
          <p v-if="errors.roles" class="mt-1 text-sm text-red-600">
            {{ errors.roles[0] }}
          </p>
        </div>
        <div class="flex items-center justify-end gap-3">
          <RouterLink
            :to="{ name: 'UserIndex' }"
            class="rounded-md border px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </RouterLink>
          <button
            type="submit"
            class="rounded-md bg-indigo-600 px-5 py-2.5 text-sm
                   font-medium text-white hover:bg-indigo-700
                   focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            Update User
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import useUsers from '@/composables/users'

const route = useRoute()
const { getUser, updateUsers, errors } = useUsers()


const form = reactive({
  name: '',
  email: '',
  password: '',
  roles: ''
})

const availableRoles = ['admin', 'panelist', 'student']

const loading = ref(true)
const userExists = ref(true)

let user = null

onMounted(async () => {
  try {
    const data = await getUser(route.params.id)

    if (data) {
      user = data
      form.name = data.name || ''
      form.email = data.email || ''
      form.roles = data.roles && data.roles.length ? data.roles[0] : ''
    } else {
      userExists.value = false
    }
  } catch (err) {
    console.error('Failed to load user:', err)
    userExists.value = false
  } finally {
    loading.value = false
  }
})

const submit = async () => {
  if (!user) return

  const dataToSend = {
    ...form,
    roles: form.roles 
  }

  try {
    await updateUsers(route.params.id, dataToSend)
  
  } catch (err) {
    console.error('Failed to update user:', err)
  }
}
</script>
