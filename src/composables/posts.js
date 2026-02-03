import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

export default function usePosts() {

    const posts = ref([])
    const post = ref({})
    const errors = ref('')
    const router = useRouter()

    const authHeader = () => ({
        Authorization: `Bearer ${localStorage.getItem('token')}`
    })

    const getPosts = async () => {
        const response = await axios.get(
            'http://127.0.0.1:8000/api/posts',
            { headers: authHeader() }
        )
        posts.value = response.data.posts
    }

    const getPost = async (id) => {
        const response = await axios.get(
            `http://127.0.0.1:8000/api/posts/${id}`,
            { headers: authHeader() }
        )
        post.value = response.data.post
    }

    const storePosts = async (data) => {
        try {
            await axios.post(
                'http://127.0.0.1:8000/api/posts',
                data,
                {
                    headers: authHeader()
                }
            )
            router.push({ name: 'PostIndex' })
        } catch (error) {
            if (error.response?.status === 422) {
                errors.value = error.response.data.errors
            }
        }
    }

    const updatePosts = async (id) => {
        try {
            await axios.put(
                `http://127.0.0.1:8000/api/posts/${id}`,
                post.value,
                { headers: authHeader() }
            )
            router.push({ name: 'PostIndex' })
        } catch (error) {
            if (error.response?.status === 422) {
                errors.value = error.response.data.errors
            }
        }
    }

    const deletePost = async (id) => {
        if (!window.confirm('Are you sure?')) return

        await axios.delete(
            `http://127.0.0.1:8000/api/posts/${id}`,
            { headers: authHeader() }
        )

        await getPosts()
    }

    const updateStatus = async (id, status) => {
        try {
            await axios.put(
                `http://127.0.0.1:8000/api/posts/${id}/status`,
                { status },
                { headers: authHeader() }
            )
        } catch (error) {
            console.error(error)
        }
    }

    return {
        post,
        posts,
        getPosts,
        getPost,
        storePosts,
        updatePosts,
        deletePost,
        updateStatus,
        errors
    }
}
