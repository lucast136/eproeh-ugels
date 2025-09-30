import { ref } from 'vue'
import { useQuasar, debounce } from 'quasar'
import { api } from 'src/boot/axios'
import { useAppStore } from 'src/stores/useAppStore'

export function useQuestionOperations() {
  const $q = useQuasar()
  const appStore = useAppStore()

  const loading = ref(false)
  const saving = ref(false)

  // Funciones de API
  const getQuestions = async (testId) => {
    try {
      loading.value = true
      const response = await api.get(`/tests/${testId}/questions`, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp,
        },
        params: {
          include: 'questionOptions',
        },
      })
      return response.data
    } catch (error) {
      console.error('Error al obtener preguntas:', error)
      $q.notify({
        type: 'negative',
        message: 'Error al cargar las preguntas',
      })
      return { data: [] }
    } finally {
      loading.value = false
    }
  }

  const saveQuestion = async (testId, question, isNew = false) => {
    try {
      let response
      if (isNew) {
        // Crear nueva pregunta
        const questionData = { ...question }
        delete questionData.question_options
        response = await api.post(`/tests/${testId}/questions`, questionData, {
          headers: {
            Accept: 'application/json',
            Authorization: 'Bearer ' + appStore.tokenApp,
          },
        })
      } else {
        // Actualizar pregunta existente
        const questionData = { ...question }
        delete questionData.question_options
        response = await api.put(`/tests/${testId}/questions/${question.id}`, questionData, {
          headers: {
            Accept: 'application/json',
            Authorization: 'Bearer ' + appStore.tokenApp,
          },
        })
      }
      return response.data
    } catch (error) {
      console.error('Error al guardar pregunta:', error)
      throw error
    }
  }

  const saveQuestionOption = async (questionId, option, isNew = false) => {
    try {
      let response
      if (isNew) {
        response = await api.post(`/question/${questionId}/options`, option, {
          headers: {
            Accept: 'application/json',
            Authorization: 'Bearer ' + appStore.tokenApp,
          },
        })
      } else {
        response = await api.put(`/question/${questionId}/options/${option.id}`, option, {
          headers: {
            Accept: 'application/json',
            Authorization: 'Bearer ' + appStore.tokenApp,
          },
        })
      }
      return response.data
    } catch (error) {
      console.error('Error al guardar opción:', error)
      throw error
    }
  }

  const deleteQuestion = async (testId, questionId) => {
    try {
      await api.delete(`/tests/${testId}/questions/${questionId}`, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp,
        },
      })
    } catch (error) {
      console.error('Error al eliminar pregunta:', error)
      throw error
    }
  }

  const deleteQuestionOption = async (questionId, optionId) => {
    try {
      await api.delete(`/question/${questionId}/options/${optionId}`, {
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp,
        },
      })
    } catch (error) {
      console.error('Error al eliminar opción:', error)
      throw error
    }
  }

  // Batch Operations para Laravel Orion
  const batchCreateQuestions = async (testId, questions) => {
    try {
      const response = await api.post(
        `/tests/${testId}/questions/batch`,
        {
          resources: questions.map((q) => {
            const questionData = { ...q }
            delete questionData.question_options
            return questionData
          }),
        },
        {
          headers: {
            Accept: 'application/json',
            Authorization: 'Bearer ' + appStore.tokenApp,
          },
        },
      )
      return response.data
    } catch (error) {
      console.error('Error en batch create questions:', error)
      throw error
    }
  }

  const batchUpdateQuestions = async (testId, questions) => {
    try {
      const response = await api.patch(
        `/tests/${testId}/questions/batch`,
        {
          resources: questions.map((q) => {
            const questionData = { ...q }
            delete questionData.question_options
            return questionData
          }),
        },
        {
          headers: {
            Accept: 'application/json',
            Authorization: 'Bearer ' + appStore.tokenApp,
          },
        },
      )
      return response.data
    } catch (error) {
      console.error('Error en batch update questions:', error)
      throw error
    }
  }

  const batchCreateOptions = async (questionId, options) => {
    try {
      const response = await api.post(
        `/question/${questionId}/options/batch`,
        {
          resources: options,
        },
        {
          headers: {
            Accept: 'application/json',
            Authorization: 'Bearer ' + appStore.tokenApp,
          },
        },
      )
      return response.data
    } catch (error) {
      console.error('Error en batch create options:', error)
      throw error
    }
  }

  const batchUpdateOptions = async (questionId, options) => {
    try {
      const response = await api.patch(
        `/question/${questionId}/options/batch`,
        {
          resources: options,
        },
        {
          headers: {
            Accept: 'application/json',
            Authorization: 'Bearer ' + appStore.tokenApp,
          },
        },
      )
      return response.data
    } catch (error) {
      console.error('Error en batch update options:', error)
      throw error
    }
  }

  // Funciones debounced
  const debouncedSaveQuestion = debounce(async (testId, question) => {
    try {
      const questionData = { ...question }
      delete questionData.question_options

      if (question.id) {
        await api.put(`/tests/${testId}/questions/${question.id}`, questionData, {
          headers: {
            Accept: 'application/json',
            Authorization: 'Bearer ' + appStore.tokenApp,
          },
        })
      }
    } catch (error) {
      console.error('Error al guardar pregunta con debounce:', error)
      $q.notify({
        type: 'negative',
        message: 'Error al guardar pregunta',
      })
    }
  }, 500)

  const debouncedSaveOption = debounce(async (questionId, option) => {
    try {
      if (option.id && questionId) {
        await api.put(`/question/${questionId}/options/${option.id}`, option, {
          headers: {
            Accept: 'application/json',
            Authorization: 'Bearer ' + appStore.tokenApp,
          },
        })
      }
    } catch (error) {
      console.error('Error al guardar opción con debounce:', error)
      $q.notify({
        type: 'negative',
        message: 'Error al guardar opción',
      })
    }
  }, 500)

  return {
    loading,
    saving,
    getQuestions,
    saveQuestion,
    saveQuestionOption,
    deleteQuestion,
    deleteQuestionOption,
    batchCreateQuestions,
    batchUpdateQuestions,
    batchCreateOptions,
    batchUpdateOptions,
    debouncedSaveQuestion,
    debouncedSaveOption,
  }
}
