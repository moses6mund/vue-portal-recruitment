<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { usePanelistAssignment } from '@/composables/assign'

const route = useRoute()
const applicationId = Number(route.params.id)
const selectedPanelists = ref([])   
const comment = ref('')             

const {
    loading,
    error,
    success,
    panelists,
    allPanelists,
    fetchPanelists,
    fetchAllPanelists,
    assignSelectedPanelists
} = usePanelistAssignment()


onMounted(() => {
    fetchPanelists(applicationId)
    fetchAllPanelists()
})


const handleAssign = async () => {
    if (selectedPanelists.value.length === 0) {
        alert('Select at least one panelist')
        return
    }

    
    if (!comment.value.trim()) {
        alert('Please enter a comment')
        return
    }

    await assignSelectedPanelists(applicationId, selectedPanelists.value, comment.value)
    
   
    selectedPanelists.value = []
    comment.value = ''

    
    fetchPanelists(applicationId)
}
</script>

<template>
  <div class="panelist-assignment max-w-lg mx-auto p-4">
    <h2 class="text-xl font-bold mb-4">Assign Panelists</h2>

    <p v-if="error" class="text-red-500 mb-2">{{ error }}</p>
    <p v-if="success" class="text-green-500 mb-2">{{ success }}</p>

    <div class="mb-4">
      <h3 class="font-semibold">Available Panelists:</h3>
      <ul class="mt-2">
        <li v-for="p in allPanelists" :key="p.id">
          <label class="flex items-center gap-2">
            <input type="checkbox" :value="p.id" v-model="selectedPanelists" />
            {{ p.name }}
          </label>
        </li>
      </ul>

      <label class="block mt-2">
        Comment:
        <input
          type="text"
          v-model="comment"
          class="border rounded px-2 py-1 w-full"
          placeholder="Enter comment"
        />
      </label>
    </div>

    <button
      class="bg-blue-500 text-white px-4 py-2 rounded"
      :disabled="loading"
      @click="handleAssign"
    >
      {{ loading ? 'Assigning...' : 'Assign Selected Panelists' }}
    </button>

   
    <div class="mt-6">
      <h3 class="font-semibold">Currently Assigned Panelists:</h3>
      <ul class="mt-2">
        <li v-for="p in panelists" :key="p.id">{{ p.name }}
        </li>
        <p class="text-gray-600">
        <strong>Comment:</strong>
        {{ panelists[0]?.pivot?.comments || 'No comment provided' }}
        </p>
      </ul>
      <p v-if="panelists.length === 0" class="text-gray-500">No panelists assigned yet.</p>
    </div>
  </div>
</template>
