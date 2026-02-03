<template>
  <div class="max-w-6xl mx-auto mt-10 p-6 bg-white rounded shadow">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-3xl font-bold text-gray-800">All Posts</h2>
      <RouterLink :to="{ name: 'PostCreate' }"
        class="px-4 py-2 bg-indigo-500 hover:bg-indigo-700 text-white rounded transition">
        New Post
      </RouterLink>
    </div>
    <div v-if="loading" class="text-center py-10">
      loading...
    </div>
    <div class="overflow-x-auto rounded-lg shadow">
      <table class="min-w-full border border-gray-200">
        <thead class="bg-gray-100">
          <tr>
            <th class="py-2 px-4 text-left">Name of Job posted</th>
            <th class="py-2 px-4 text-left">Department</th>
            <th class="py-2 px-4 text-left">Location</th>
            <th class="py-2 px-4 text-left">salary</th>
            <th class="py-2 px-4 text-left">Status</th>
            <th class="py-2 px-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="post in posts" :key="post.id" class="border-b hover:bg-gray-50 transition">
            <td class="py-2 px-4">{{ post.title }}</td>
            <td class="py-2 px-4">{{ post.department }}</td>
            <td class="py-2 px-4">{{ post.location }}</td>
            <td class="py-2 px-4">{{ post.salary }}</td>
            <th class="py-2 px-2">{{ post.status }}</th>
            <td class="py-2 px-4 text-right">
              <div class="inline-flex gap-2 justify-end">
                <RouterLink :to="{ name: 'PostEdit', params: { id: post.id } }"
                  class="px-3 py-1 bg-yellow-400 hover:bg-yellow-500 text-white rounded transition">
                  Edit
                </RouterLink>
                <button @click="approveStatus(post, 'closed')"
                  class="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded transition">
                  Approve
                </button>

                <button @click="deletePost(post.id)"
                  class="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded transition">
                  Delete
                </button>
                <RouterLink :to="{ name: 'ApplicationCreate', params:{ id: post.id} }"
                class="px-4 py-2 bg-indigo-500 hover:bg-indigo-700 text-white rounded transition">
                Apply
              </RouterLink>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="posts.length === 0" class="text-center py-10 text-gray-500">
      No posts found. Create a new post to get started.
    </div>
  </div>
</template>

<script setup>
import { ref,onMounted,computed } from "vue"
import { RouterLink } from "vue-router"
import usePosts from "@/composables/posts"

const { posts, getPosts, deletePost, updateStatus } = usePosts()

const loading = ref(true)

onMounted(async() => {
  await getPosts()
  loading.value = false
})

const approveStatus = (post, status) => {
  updateStatus(post.id, status)
  post.status =status // this update vue memory in real time
}

const props = defineProps({
  roles: {
    type: String,
    required: true
  }
})

const isAdmin = computed(() => props.roles === 'admin')

</script>
