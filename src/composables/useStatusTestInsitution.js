import { api } from 'src/boot/axios'
import { useAppStore } from 'src/stores/useAppStore'
import { ref } from 'vue'

export const useStatusTestInstitution = () => {
  const loading = ref(false)
  const appStore = useAppStore()

  const getStatusTestInstitution = async (testId, IEId) => {
    try {
      loading.value = true

      const params = {
        filters: [
          { field: 'test_id', operator: '=', value: testId },
          { field: 'educational_institution_id', operator: '=', value: IEId },
        ],
      }
      const response = await api.post(`/status-test-institutions/search`, params, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp,
        },
      })
      // console.log('Año académico por defecto:', response.data.data[0])
      if (response.data.data.length === 0) {
        //retorna un objeto vacio por defecto si no existe registro
        return {
          test_id: testId,
          educational_institution_id: IEId,
          started: false,
          in_progress: false,
          completed: false,
          rejected: false,
          observations: '-',
        }
      }
      return response.data.data[0]
    } catch (error) {
      console.error('Error al obtener el estado del test por institución educativa:', error)
    } finally {
      loading.value = false
    }
  }
  const setStartedStatusTestInstitution = async (testId, IEId) => {
    try {
      loading.value = true

      const params = {
        test_id: testId,
        educational_institution_id: IEId,
        started: true,
        in_progress: true,
        completed: false,
        rejected: false,
        observations: '-',
        user_id: appStore.dataUser.id,
      }
      const response = await api.post(`/status-test-institutions`, params, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp,
        },
      })
      console.log('Respuesta al iniciar el estado de la prueba:', response.data)
      return response.data.data
    } catch (error) {
      console.error('Error al iniciar el estado de la prueba:', error)
    } finally {
      loading.value = false
    }
  }
  const setCompletedStatusTestInstitution = async (statusTestId) => {
    try {
      loading.value = true
      const params = {
        completed: true,
        user_id: appStore.dataUser.id,
      }
      const response = await api.patch(`/status-test-institutions/${statusTestId}`, params, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp,
        },
      })
      console.log('Respuesta al completar el estado de la prueba:', response.data)
      return response.data.data
    } catch (error) {
      console.error('Error al completar el estado de la prueba:', error)
    } finally {
      loading.value = false
    }
  }

  const setRejectedStatusTestInstitution = async (testId, IEId, observation) => {
    try {
      loading.value = true

      const params = {
        test_id: testId,
        educational_institution_id: IEId,
        started: false,
        in_progress: false,
        completed: false,
        rejected: true,
        observations: observation,
        user_id: appStore.dataUser.id,
      }
      const response = await api.post(`/status-test-institutions`, params, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp,
        },
      })
      console.log('Respuesta al rechazar el estado de la prueba:', response.data.data[0])
      return response.data
    } catch (error) {
      console.error('Error al rechazar el estado de la prueba:', error)
    } finally {
      loading.value = false
    }
  }

  return {
    getStatusTestInstitution,
    setStartedStatusTestInstitution,
    setRejectedStatusTestInstitution,
    setCompletedStatusTestInstitution,
    loading,
  }
}
