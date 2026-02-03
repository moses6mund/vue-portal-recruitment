import axios from 'axios'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

export default function useAuth() {
  const errors = ref("")
  const user = ref(null) 
  const router = useRouter()

  const register = async (data) => {
    try {
      const response = await axios.post("http://127.0.0.1:8000/api/register", data)
      const token = response.data.access_token
      localStorage.setItem('token', token)
      user.value = response.data.user
      localStorage.setItem('user', JSON.stringify(user.value))
      router.push({name: 'login'})
      return response.data
    } catch (error) {
      if (error.response && error.response.status === 422) {
        errors.value = error.response.data.errors
      }
    }
  }

  const login = async (data) => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/login",
        data,
        {
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          }
        }
      )

      const token = response.data.access_token
      localStorage.setItem('token', token)

      user.value = response.data.user
      localStorage.setItem('user', JSON.stringify(user.value))

      console.log(response.data)

      router.push('/dashboard')

    } catch (error) {
      if (error.response) {
        if (error.response.status === 422) {
          errors.value = error.response.data.errors
        } else if (error.response.status === 401) {
          errors.value = error.response.data.error
        } else {
          console.error("Login error:", error.response.data)
        }
      } else {
        console.error("Network or CORS error:", error)
      }
    }
  }

  const logout = async () => {
    try {
      const token = localStorage.getItem('token')

      if (token) {
        await axios.post(
          "http://127.0.0.1:8000/api/logout",
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        )
      }

      user.value = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      router.push('/')
    } catch (err) {
      console.error('Logout failed:', err)
    }
  }

  return {
    register,
    login,
    logout,
    user,
    errors
  }
}
