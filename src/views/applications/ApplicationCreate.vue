<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import useApplications from '@/composables/applications'

const route = useRoute()

console.log(route.params.id)
const router = useRouter()

const { storeApplication, errors } = useApplications()


const form = reactive({
  post_id: route.params.id,
  position: '',
  resume: '',
  location: ''
})


const submit = async () => {
  if (!form.post_id) {
    errors.value = { general: ['Post ID is missing'] }
    return
  }

  await storeApplication(form)
  router.push({ name: 'ApplicationIndex' })
}
</script>

<template>
  <div class="max-w-2xl mx-auto mt-12 px-4">
    <div class="rounded-lg border border-gray-200 bg-white shadow-sm">
      <div class="border-b px-6 py-4">
        <h2 class="text-lg font-semibold text-gray-800">
          Create Application
        </h2>
      </div>

      <form @submit.prevent="submit" class="space-y-6 px-6 py-6">
        
        <div>
          <label class="block text-sm font-medium text-gray-700">
            Name of Position
          </label>
          <input
            v-model="form.position"
            type="text"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm
                   focus:border-indigo-500 focus:ring-indigo-500"
            placeholder="Enter job name"
          />
          <p v-if="errors.position" class="mt-1 text-sm text-red-600">
            {{ errors.position[0] }}
          </p>
        </div>

        
        <div>
          <label class="block text-sm font-medium text-gray-700">
            Resume
          </label>
          <input
            v-model="form.resume"
            type="text"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm
                   focus:border-indigo-500 focus:ring-indigo-500"
            placeholder="Enter resume text or file path"
          />
          <p v-if="errors.resume" class="mt-1 text-sm text-red-600">
            {{ errors.resume[0] }}
          </p>
        </div>

        
        <p v-if="errors.general" class="mt-1 text-sm text-red-600">
          {{ errors.general[0] }}
        </p>

        <div class="flex items-center justify-end gap-3">
          <RouterLink
            :to="{ name: 'ApplicationIndex' }"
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
            Save Application
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
