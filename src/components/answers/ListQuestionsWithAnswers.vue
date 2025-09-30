<template>
  <q-card style="height: 78vh; overflow-y: auto">
    <q-card-section class="row items-center">
      <div class="text-h6">Registro de Respuestas</div>
      <q-space></q-space>
      <q-btn
        color="positive"
        :disable="props.started || props.completed"
        label="Guardar"
        size="sm"
        glossy=""
        icon="save"
        @click="saveAnswers()"
      />
    </q-card-section>
    <q-card-section>
      <q-list>
        <q-item
          v-for="(question, index) in questionsWithAnswers"
          :key="question.id"
          class="q-py-xs"
          :class="index % 2 === 0 ? 'bg-grey-2' : ''"
        >
          <q-item-section class="q-py-xs">
            <q-item-label lines="1">{{ question.order }} - {{ question.content }}</q-item-label>
          </q-item-section>
          <q-item-section avatar>
            <q-btn-toggle
              push
              :disable="props.started || props.completed"
              v-model="selectedAnswers[question.id]"
              glossy
              toggle-color="accent"
              :options="
                question.question_options.map((option) => ({
                  label: option.order,
                  value: option.id,
                }))
              "
              @update:model-value="updateAnswer(question.id, $event)"
            />
          </q-item-section>
        </q-item>
      </q-list>
    </q-card-section>
    <q-inner-loading
      :showing="loading"
      :label="infoAction"
      label-class="text-teal"
      label-style="font-size: 1.1em"
    />
  </q-card>
</template>
<script setup>
import { ref, onMounted, watch } from 'vue'
import { useQuestionWithAnswers } from 'src/composables/useQuestionWithAnswers'
import { useAppStore } from 'src/stores/useAppStore'

const { loading, infoAction, getQuestionsWithAnswers, saveBatchAnswers, deleteBatchAnswers } =
  useQuestionWithAnswers()

const appStore = useAppStore()

const props = defineProps({
  started: {
    type: Boolean,
    default: false,
  },
  completed: {
    type: Boolean,
    default: false,
  },
  testId: {
    type: Number,
    default: 0,
    required: true,
  },
  enrollmentId: {
    type: Number,
    default: 0,
    required: true,
  },
})
// Objeto reactivo para manejar las respuestas seleccionadas
const selectedAnswers = ref({})

const questionsWithAnswers = ref([])
//wacther para props testId y enrollmentId y obtener los datos con getQuestionsWithAnswers
watch(
  () => [props.testId, props.enrollmentId],
  async ([newTestId, newEnrollmentId]) => {
    if (newTestId && newEnrollmentId) {
      questionsWithAnswers.value = await getQuestionsWithAnswers(newTestId, newEnrollmentId)
      initializeAnswers()
    }
  },
  { immediate: true },
)

// Función para inicializar las respuestas existentes
const initializeAnswers = () => {
  questionsWithAnswers.value.forEach((question) => {
    // Buscar si ya existe una respuesta para esta pregunta
    const answeredOption = question.question_options.find(
      (option) => option.answers && option.answers.length > 0,
    )

    if (answeredOption) {
      selectedAnswers.value[question.id] = answeredOption.id
    } else {
      selectedAnswers.value[question.id] = null
    }
  })
}

// Función para manejar cambios en las respuestas
const updateAnswer = (questionId, optionId) => {
  selectedAnswers.value[questionId] = optionId

  // Aquí puedes agregar lógica para guardar en el backend
  // saveAnswer(questionId, optionId)
  // console.log(selectedAnswers.value)
}

// funcion que genera el array para guardar las respuestas
const prepareAnswersToSave = () => {
  const answersToSave = []
  for (const [questionId, optionId] of Object.entries(selectedAnswers.value)) {
    if (optionId !== null) {
      // Buscar la pregunta y la opción seleccionada
      const question = questionsWithAnswers.value.find((q) => q.id == questionId)
      const selectedOption = question?.question_options.find((opt) => opt.id == optionId)

      // Buscar si ya existe una respuesta para obtener el ID
      const existingAnswer = selectedOption?.answers?.find(
        (answer) => answer.enrollment_id === props.enrollmentId,
      )
      const answerId = existingAnswer?.id || 0

      // Calcular score_auto basado en si la opción es correcta
      const score_auto = selectedOption?.is_correct ? question.score : 0

      answersToSave.push({
        id: answerId,
        question_id: parseInt(questionId),
        question_option_id: optionId,
        enrollment_id: props.enrollmentId,
        score_auto: score_auto,
        tried: 1,
        user_id: appStore.dataUser.id,
        score_manual: 0,
        answer_value: selectedOption?.option_value || '',
      })
    }
  }
  return answersToSave
}

//preparar array para eliminar las respuestas a guardar
const prepareAnswersToDelete = () => {
  const answersToDelete = []

  questionsWithAnswers.value.forEach((question) => {
    question.question_options.forEach((option) => {
      if (option.answers && option.answers.length > 0) {
        option.answers.forEach((answer) => {
          answersToDelete.push(answer.id)
        })
      }
    })
  })

  return answersToDelete
}

//funcion para guardar las respuestas
const saveAnswers = async () => {
  const answersToSave = prepareAnswersToSave()
  const answersToDelete = prepareAnswersToDelete()
  //verificar si existe datos para eliminar
  if (answersToDelete.length) {
    const resourceDelete = { resources: answersToDelete }
    deleteBatchAnswers(resourceDelete)
  }
  //verificar si existe datos para guardar
  if (answersToSave.length) {
    const answersToSaveWithoutIds = answersToSave.map((answer) => {
      // eslint-disable-next-line no-unused-vars
      const { id, ...answerWithoutId } = answer
      return answerWithoutId
    })
    const resourceSave = { resources: answersToSaveWithoutIds }
    await saveBatchAnswers(resourceSave)
    questionsWithAnswers.value = await getQuestionsWithAnswers(props.testId, props.enrollmentId)
    initializeAnswers()
  }

  // console.log('Saving answers:', answersToSave)
  // console.log('Deleting answers:', answersToDelete)
}
//funcion para ingresar respuestas en los questions al guardar por primera vez

// Inicializar al montar el componente
onMounted(() => {
  initializeAnswers()
})
</script>
