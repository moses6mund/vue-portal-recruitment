import { ref } from 'vue'
import axios from 'axios'

export function usePanelistAssignment() {
    const loading = ref(false)
    const error = ref(null)
    const success = ref(null)
    const panelists = ref([])      // currently assigned panelists
    const allPanelists = ref([])   // all available panelists

    // Fetch assigned panelists for a specific application
    const fetchPanelists = async (applicationId) => {
        loading.value = true
        error.value = null
        try {
            const response = await axios.get(
                `http://127.0.0.1:8000/api/application/${applicationId}/panelists`,
                {
                    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
                }
            )
            panelists.value = response.data.panelists || []
        } catch (err) {
            error.value = err.response?.data?.message || 'Failed to fetch assigned panelists'
        } finally {
            loading.value = false
        }
    }

    // Fetch all available panelists for selection
    const fetchAllPanelists = async () => {
        try {
            const response = await axios.get(
                `http://127.0.0.1:8000/api/panelists`,
                {
                    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
                }
            )
            allPanelists.value = response.data.panelists || []
        } catch (err) {
            error.value = err.response?.data?.message || 'Failed to fetch all panelists'
        }
    }

    // Assign selected panelists with a comment
    const assignSelectedPanelists = async (applicationId, selectedIds, comment = '') => {
        loading.value = true
        error.value = null
        success.value = null

        try {
            // ensure comment is never null
            if (!comment) comment = ''

            const response = await axios.post(
                `http://127.0.0.1:8000/api/application/${applicationId}/assign-panelists`,
                {
                    panelist_ids: selectedIds,
                    comments: comment
                },
                {
                    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
                }
            )

            panelists.value = response.data.panelists || []
            success.value = response.data.message || 'Panelists assigned successfully'
        } catch (err) {
            error.value = err.response?.data?.message || 'Failed to assign panelists'
        } finally {
            loading.value = false
        }
    }

    return {
        loading,
        error,
        success,
        panelists,
        allPanelists,
        fetchPanelists,
        fetchAllPanelists,
        assignSelectedPanelists
    }
}
