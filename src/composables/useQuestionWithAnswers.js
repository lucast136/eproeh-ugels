import { api } from 'src/boot/axios'
import { useAppStore } from 'src/stores/useAppStore'
import { ref } from 'vue'

export const useQuestionWithAnswers = () => {
  const loading = ref(false)
  const infoAction = ref('')
  const appStore = useAppStore()

  const getQuestionsWithAnswers = async (testId, enrollmentId) => {
    try {
      loading.value = true
      infoAction.value = 'Cargando preguntas y respuestas...'
      const params = {
        includes: [
          {
            relation: 'questionOptions.answers',
            filters: [
              {
                field: 'questionOptions.answers.enrollment_id',
                operator: '=',
                value: enrollmentId,
              },
            ],
          },
        ],
      }
      const response = await api.post(`/tests/${testId}/questions/search`, params, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp,
        },
      })
      console.log('Cuestionario con respuestas:', response.data.data)
      return response.data.data
    } catch (error) {
      console.error('Error al obtener el cuestionario con respuestas:', error)
    } finally {
      loading.value = false
    }
  }

  const saveBatchAnswers = async (answers) => {
    try {
      loading.value = true
      infoAction.value = 'Guardando respuestas...'
      const response = await api.post(`/answers/batch`, answers, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp,
        },
      })
      console.log('Respuestas guardadas:', response.data)
      return response.data
    } catch (error) {
      console.error('Error al guardar las respuestas:', error)
    } finally {
      loading.value = false
    }
  }
  const deleteBatchAnswers = async (answers) => {
    try {
      loading.value = true
      const response = await api.delete(`/answers/batch`, {
        data: answers,
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp,
        },
      })
      // console.log('Respuestas eliminadas:', response.data)
      return response.data
    } catch (error) {
      console.error('Error al eliminar las respuestas:', error)
    } finally {
      loading.value = false
    }
  }

  return {
    getQuestionsWithAnswers,
    saveBatchAnswers,
    deleteBatchAnswers,
    loading,
  }
}
