<template>
  <div class="max-w-6xl mx-auto mt-10 p-6 bg-white rounded shadow">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-3xl font-bold text-gray-800">Applications</h2>
      
    </div>
    <div v-if="loading" class="text-center py-10">
      loading...
    </div>
    <div class="overflow-x-auto rounded-lg shadow">
      <table class="min-w-full border border-gray-200">
        <thead class="bg-gray-100">
          <tr>
            <th class="py-2 px-4 text-left">Position</th>
            <th class="py-2 px-4 text-left">resume</th>
            <th class="py-2 px-4 text-left">randomScore(1,10)</th>
            <th class="py-2 px-4 text-left">final score</th>
            <th class="py-2 px-4 text-left">status</th>
            <th class="py-2 px-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="application in applications" :key="application.id" class="border-b hover:bg-gray-50 transition">
            <td class="py-2 px-4">{{ application.position }}</td>
            <td class="py-2 px-4">{{ application.resume }}</td>
            <td class="py-2 px-4">{{ application.resume_score }}</td>
            <td class="py-2 px-4">{{ application.final_score }}</td>
            <td>{{ application.status }}</td>
            <td class="py-2 px-4 text-right">
              <div class="inline-flex gap-2 justify-end">
                <!-- <RouterLink :to="{ name: 'PostEdit', params: { id: post.id } }"
                  class="px-3 py-1 bg-yellow-400 hover:bg-yellow-500 text-white rounded transition">
                  Edit
                </RouterLink>

                <button @click="deletePost(post.id)"
                  class="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded transition">
                  Delete
                </button> -->
                
                <button @click="approveStatus(application, 'approved')"
                  class="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded transition">
                  Approve
                </button>
                
                <button @click="approveStatus(application, 'closed')"
                  class="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded transition">
                  Closed
                </button>
                <RouterLink :to="{ name: 'Assign', params: { id: application.id } }"
                  class="px-3 py-1 bg-blue-400 hover:bg-blue-500 text-white rounded transition">
                  assign
                </RouterLink>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="applications.length === 0" class="text-center py-10 text-gray-500">
      No aplications found. Create a new application to get started.
    </div>
  </div>
</template>
<script setup>
import { onMounted,ref } from 'vue'
import { RouterLink } from 'vue-router'
import useApplications from '@/composables/applications'

const { applications, getApplications, updateStatus } = useApplications()

const loading = ref(true)

onMounted(async() => {
    await getApplications()
    loading.value = false
})

const approveStatus = async(application, status) => {
  console.log('approvedStatus called', application.id, status)
  await updateStatus(application.id, status)
  application.status = status // this update vue memory change ui immediately
  
}
</script>