<template>
  <div class="max-w-6xl mx-auto mt-10 p-6 bg-white rounded shadow">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-3xl font-bold text-gray-800">All Users</h2>
      <RouterLink
        :to="{ name: 'UserCreate' }"
        class="px-4 py-2 bg-indigo-500 hover:bg-indigo-700 text-white rounded transition"
      >
        New User
      </RouterLink>
    </div>

    <div v-if="loading" class="text-center py-10">
      Loading...
    </div>

    <div v-else class="overflow-x-auto rounded-lg shadow">
      <table v-if="users.length > 0" class="min-w-full border border-gray-200">
        <thead class="bg-gray-100">
          <tr>
            <th class="py-2 px-4 text-left">Name</th>
            <th class="py-2 px-4 text-left">Email</th>
            <th class="py-2 px-4 text-left">Roles</th>
            <th class="py-2 px-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="userItem in users"
            :key="userItem.id"
            class="border-b hover:bg-gray-50 transition"
          >
            <td class="py-2 px-4">{{ userItem.name }}</td>
            <td class="py-2 px-4">{{ userItem.email }}</td>
            <td class="py-2 px-4">{{ userItem.roles}}</td>
            <td class="py-2 px-4 text-right">
              <div class="inline-flex gap-2 justify-end">
                <RouterLink
                  :to="{ name: 'UserEdit', params: { id: userItem.id } }"
                  class="px-3 py-1 bg-yellow-400 hover:bg-yellow-500 text-white rounded transition"
                >
                  Edit
                </RouterLink>

                <button
                  @click="deleteUser(userItem.id)"
                  class="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded transition"
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <div v-else class="text-center py-10 text-gray-500">
        No users found. Create a new user to get started.
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import useUsers from '@/composables/users'

const { users, getUsers, deleteUser } = useUsers()
const loading = ref(true)

onMounted(async () => {
  try {
    await getUsers()
  } catch (e) {
    console.error('Failed to load users:', e)
  } finally {
    loading.value = false
  }
})
</script>
