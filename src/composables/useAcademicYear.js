import { api } from 'src/boot/axios'
import { useAppStore } from 'src/stores/useAppStore'
import { ref } from 'vue'

export const useAcademicYear = () => {
  const loading = ref(false)
  const appStore = useAppStore()

  const getAcademicYearDefault = async () => {
    try {
      loading.value = true
      // obtenemos el año actual de la fecha actual
      const yearNow = new Date().getFullYear()
      const params = {
        filters: [{ field: 'year', operator: '=', value: yearNow }],
      }
      const response = await api.post(`/academic-years/search`, params, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp,
        },
      })
      // console.log('Año académico por defecto:', response.data.data[0])
      return response.data.data[0]
    } catch (error) {
      console.error('Error al obtener el año académico por defecto:', error)
    } finally {
      loading.value = false
    }
  }

  return {
    getAcademicYearDefault,
    loading,
  }
}
