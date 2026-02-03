<template>
  <div class="max-w-2xl mx-auto mt-12 px-4">
    <div class="rounded-lg border border-gray-200 bg-white shadow-sm">
      <div class="border-b px-6 py-4">
        <h2 class="text-lg font-semibold text-gray-800">
          Create Post
        </h2>
      </div>
      <div v-if="loading" class="text-center py-10">
        Loading post...
      </div>

      <form @submit.prevent="submit" class="space-y-6 px-6 py-6">
        <div>
          <label class="block text-sm font-medium text-gray-700">
            Job Post Name
          </label>
          <input v-model="post.title" type="text" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm
                   focus:border-indigo-500 focus:ring-indigo-500" placeholder="Enter post name" />
          <p v-if="errors.title" class="mt-1 text-sm text-red-600">
            {{ errors.title[0] }}
          </p>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">
            Department
          </label>
          <input v-model="post.department" type="text" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm
                   focus:border-indigo-500 focus:ring-indigo-500" placeholder="post-slug" />
          <p v-if="errors.department" class="mt-1 text-sm text-red-600">
            {{ errors.department[0] }}
          </p>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">
            Location
          </label>
          <input v-model="post.location" type="text" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm
                   focus:border-indigo-500 focus:ring-indigo-500" placeholder="location" />
          <p v-if="errors.location" class="mt-1 text-sm text-red-600">
            {{ errors.location[0] }}
          </p>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">
            Salary
          </label>
          <input v-model="post.salary" type="text" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm
                   focus:border-indigo-500 focus:ring-indigo-500" placeholder="post-slug" />
          <p v-if="errors.salary" class="mt-1 text-sm text-red-600">
            {{ errors.salary[0] }}
          </p>
        </div>
        <div class="flex items-center justify-end gap-3">
          <RouterLink :to="{ name: 'PostIndex' }"
            class="rounded-md border px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Cancel</RouterLink>
          <button type="submit" class="rounded-md bg-indigo-600 px-5 py-2.5 text-sm
                   font-medium text-white hover:bg-indigo-700
                   focus:outline-none focus:ring-2 focus:ring-indigo-500">
            Save Post
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import usePosts from '@/composables/posts'

const route = useRoute()

const { post, getPost, updatePosts, errors } = usePosts()

const loading = ref(true)
const submit = async () => {
  await updatePosts(route.params.id)
}

onMounted(async() => {
  await getPost(route.params.id)
  loading.value = false
})
</script>
