<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import useAuth from '@/composables/auth'
import usePosts from '@/composables/posts'

const { logout} = useAuth()

const log = async() => {
  await logout()
}

const { getPosts, posts } = usePosts()

onMounted ( async() => {
  await getPosts()
})

const sidebarOpen = ref(true)

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const sidebarClass = computed(() =>
  sidebarOpen.value
    ? 'w-64 translate-x-0'
    : '-translate-x-full w-0'
)

const mainClass = computed(() =>
  sidebarOpen.value
    ? 'md:ml-64'
    : 'md:ml-0'
)

const props = defineProps({
  roles: {
    type: String,
    required: true,
  }
})

const user = ref({})
try{
  const storedUser = JSON.parse(localStorage.getItem('user'))
  if(storedUser){
    user.value = storedUser
  }
}catch(e){
  console.error('fail to parse user from localStorage', e)
}


const userName = computed(()=> user.value?. name || 'Guest')

const isAdmin = computed(() => props.roles === 'admin')
</script>

<template>
  <div class="flex h-screen bg-gray-100">

    <aside :class="[
      'bg-white shadow-lg fixed top-0 left-0 h-full z-20 transition-all duration-300 overflow-hidden',
      sidebarClass
    ]">
      <div class="p-4 border-b flex items-center justify-center">
        <span v-if="sidebarOpen" class="text-xl font-bold text-indigo-600">Admin Panel</span>
        <span v-else class="text-indigo-600 font-bold text-lg">AP</span>
      </div>

      <nav class="flex flex-col mt-2">
        <RouterLink
          class="flex items-center gap-4 py-3 px-4 hover:bg-indigo-100 hover:text-indigo-700 transition rounded"
          to="/dashboard">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h18v18H3V3z" />
          </svg>
          <span v-if="sidebarOpen">Dashboard</span>
        </RouterLink>
        <RouterLink
          class="flex items-center gap-4 py-3 px-4 hover:bg-indigo-100 hover:text-indigo-700 transition rounded"
          to="/posts">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <span v-if="sidebarOpen">Posts</span>
        </RouterLink>
        <RouterLink
          class="flex items-center gap-4 py-3 px-4 hover:bg-indigo-100 hover:text-indigo-700 transition rounded"
          to="/applications">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h18v18H3V3z" />
          </svg>
          <span v-if="sidebarOpen">Applications</span>
        </RouterLink>
        <div>
          <RouterLink
           v-if="isAdmin"
          class="flex items-center gap-4 py-3 px-4 hover:bg-indigo-100 hover:text-indigo-700 transition rounded"
          to="/users">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M12 5v14" />
          </svg>
          <span v-if="sidebarOpen">Users</span>
        </RouterLink>
        </div>
        <RouterLink
          class="flex items-center gap-4 py-3 px-4 hover:bg-indigo-100 hover:text-indigo-700 transition rounded"
          to="/settings">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v8m4-4H8" />
          </svg>
          <span v-if="sidebarOpen">Settings</span>
        </RouterLink>
      </nav>
    </aside>

    <div :class="['flex-1 flex flex-col transition-all duration-300', mainClass]">

      <header class="flex items-center justify-between bg-white shadow px-6 py-4 sticky top-0 z-10">
        <button @click="toggleSidebar" class="text-gray-600 focus:outline-none">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <div class="flex items-center space-x-4">
          <span class="text-gray-600">{{userName}}</span>
          <button @click="log" class="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition">
            Logout
          </button>
        </div>
      </header>
      <main class="p-6 flex-1 overflow-y-auto">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          <div class="bg-white shadow rounded-lg p-4">
            <h3 class="text-gray-700 font-semibold">Total Orders</h3>
            <p class="mt-2 text-2xl font-bold">120</p>
          </div>
          <div class="bg-white shadow rounded-lg p-4">
            <h3 class="text-gray-700 font-semibold">Total Products</h3>
            <p class="mt-2 text-2xl font-bold">54</p>
          </div>
          <div class="bg-white shadow rounded-lg p-4">
            <h3 class="text-gray-700 font-semibold">Total Users</h3>
            <p class="mt-2 text-2xl font-bold">87</p>
          </div>
        </div>
        <div class="mt-6 bg-white shadow rounded-lg overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Posts</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Salary</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for = "(post,index) in posts" :key = "post.id">
                <td class="px-6 py-4 whitespace-nowrap">{{index+1}}</td>
                <td class="px-6 py-4 whitespace-nowrap">{{post.title}}</td>
                <td class="px-6 py-4 whitespace-nowrap">{{post.department}}</td>
                <td class="px-6 py-4 whitespace-nowrap">{{post.location}}</td>
                <td class="px-6 py-4 whitespace-nowrap">{{post.salary}}</td>
                <td class="px-6 py-4 whitespace-nowrap">{{post.status}}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>

    </div>
  </div>
</template>
