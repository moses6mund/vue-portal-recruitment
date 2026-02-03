<template>
  <div class="max-w-4xl mx-auto mt-10 p-6 bg-white rounded shadow">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-3xl font-bold text-gray-800">
        {{ post?.name }}
      </h2>

      <RouterLink
        :to="{ name: 'PostIndex' }"
        class="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded transition"
      >
        Back
      </RouterLink>
    </div>

    <div v-if="loading" class="text-center py-10 text-gray-500">
      Loading post...
    </div>

    <div v-else-if="post" class="space-y-4">
      <div>
        <span class="font-semibold text-gray-700">Slug:</span>
        <p class="text-gray-600">{{ post.title }}</p>
      </div class="gap-x-2">
      <button>Approved</button>
      <button>Rejected</button>
    </div>

    <div v-else class="text-center py-10 text-red-500">
      Post not found.
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import usePosts from '@/composables/posts'

const route = useRoute()
const { post, getPost, loading } = usePosts()

onMounted(() => {
  getPost(route.params.id)
})
</script>
