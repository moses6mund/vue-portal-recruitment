import { ref } from 'vue'
import { useRouter} from 'vue-router'
import axios from 'axios'

export default function useApplications()
{
    const applications = ref([])
    const application = ref({})
    const errors = ref('')
    const router = useRouter()

    const getApplications = async() => {
        try{
            const response = await axios.get('http://127.0.0.1:8000/api/applications',{
                headers:{
                    Authorization: 'Bearer' + localStorage.getItem('token')
                }
            })
            applications.value = response.data.applications
            console.log(response.data)
        }catch(error){
            if(error.response){
                if(error.response.status == 500){
                    errors.value = error.response.data.errors
                }
            }
        }
    }

    const storeApplication = async (data) => {
    try {
        await axios.post(
            `http://127.0.0.1:8000/api/posts/${data.post_id}/applications`,
            data,
            {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token'),
                    'Content-Type': 'application/json'
                }
            }
        );

        router.push({ name: 'ApplicationIndex' });

    } catch (error) {
        if (error.response?.status === 422) {
            errors.value = error.response.data.errors;
        } else if (error.response) {
            errors.value = {
                general: [error.response.data.error || 'Server error']
            };
        } else {
            errors.value = { general: ['Network error'] };
        }
    }
    }

    const updateStatus = async (id, status) => {
    console.log('updateStatus fired', id, status)

    try {
        await axios.put(
            `http://127.0.0.1:8000/api/applications/${id}/status`,
            { status },
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            }
        )
        console.log('axios success')
    } catch (error) {
        console.error('axios error', error)
    }
    }




    return {
        application,
        applications,
        getApplications,
        storeApplication,
        updateStatus,
        errors
    }

}