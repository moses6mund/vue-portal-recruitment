import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

export default function useUsers() {
  const users = ref([])        // always an array of users
  const user = ref({})         // single user for edit
  const errors = ref({})
  const router = useRouter()

  // JWT authorization header
  const authHeader = () => ({
    Authorization: `Bearer ${localStorage.getItem('token')}`
  })

  // GET all users
  const getUsers = async () => {
    try {
      const response = await axios.get(
        'http://127.0.0.1:8000/api/users',
        { headers: authHeader() }
      )
      users.value = Array.isArray(response.data.users) ? response.data.users : []
      console.log(response.data.users)
    } catch (error) {
      console.error('Failed to fetch users:', error)
      users.value = []
    }
  }

  // GET single user
  const getUser = async (id) => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8000/api/users/${id}`,
        { headers: authHeader() }
      )
      // Ensure user is always an object
      user.value = response.data.user || {}
      return user.value
    } catch (error) {
      console.error('Failed to fetch user:', error)
      user.value = {}
      return null
    }
  }

  // POST: create a new user
  const storeUsers = async (data) => {
    errors.value = {} // reset errors
    try {
      const response = await axios.post(
        'http://127.0.0.1:8000/api/users',
        data,
        {
          headers: {
            ...authHeader(),
            'Content-Type': 'application/json'
          }
        }
      )
      // Add new user to local list
      if (response.data.user) users.value.push(response.data.user)
      router.push({ name: 'UserIndex' })
    } catch (error) {
      if (error.response?.status === 422) {
        errors.value = error.response.data.errors
      } else {
        console.error('Create user failed:', error)
      }
    }
  }

  // PUT: update a user
  const updateUsers = async (id, data) => {
    errors.value = {} // reset errors
    try {
      const response = await axios.put(
        `http://127.0.0.1:8000/api/users/${id}`,
        data,
        { headers: authHeader() }
      )
      // Update local users array
      const index = users.value.findIndex(u => u.id === id)
      if (index !== -1 && response.data.user) {
        users.value[index] = response.data.user
      }
      router.push({ name: 'UserIndex' })
    } catch (error) {
      if (error.response?.status === 422) {
        errors.value = error.response.data.errors
      } else {
        console.error('Update user failed:', error)
      }
    }
  }

  // DELETE: delete a user
  const deleteUser = async (id) => {
    if (!window.confirm('Are you sure?')) return

    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/users/${id}`,
        { headers: authHeader() }
      )
      users.value = users.value.filter(u => u.id !== id)
    } catch (error) {
      console.error('Delete user failed:', error)
    }
  }

  return {
    users,
    user,
    errors,
    getUsers,
    getUser,
    storeUsers,
    updateUsers,
    deleteUser
  }
}
