import { api } from 'src/boot/axios'
import { useAppStore } from 'src/stores/useAppStore'
import { ref } from 'vue'

export const useReports = () => {
  const loading = ref(false)
  const appStore = useAppStore()

  const getScoreStudents = async (params) => {
    try {
      loading.value = true

      const response = await api.post(`/student-scores`, params, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp,
        },
      })
      console.log('score de estudiantes:', response.data)
      return response.data
    } catch (error) {
      console.error('Error al obtener el score de estudiantes:', error)
      return []
    } finally {
      loading.value = false
    }
  }
  return {
    getScoreStudents,
    loading,
  }
}
