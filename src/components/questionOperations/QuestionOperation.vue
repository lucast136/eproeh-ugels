<template>
  <div class="q-pa-md">
    <!-- Header con información del test -->
    <div class="row items-center q-mb-md">
      <div class="col">
        <div class="text-h6">Gestión de Preguntas</div>
        <div class="text-caption text-grey-6" v-if="test">
          Test: {{ test.name }} | Total preguntas: {{ questions.length }}
        </div>
      </div>
      <div class="col-auto">
        <q-btn
          color="primary"
          icon="add"
          label="Nueva Pregunta"
          @click="addNewQuestion"
          unelevated
        />
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="text-center q-pa-xl">
      <q-spinner-dots size="50px" color="primary" />
      <div class="q-mt-md">Cargando preguntas...</div>
    </div>

    <!-- Lista de preguntas -->
    <div v-else>
      <q-card
        v-for="(question, questionIndex) in questions"
        :key="question.id || `new-${questionIndex}`"
        class="q-mb-md"
        bordered
      >
        <q-card-section>
          <!-- Header de la pregunta -->
          <div class="row items-start q-mb-md">
            <div class="col">
              <div class="text-subtitle2 text-primary">Pregunta {{ questionIndex + 1 }}</div>
            </div>
            <div class="col-auto">
              <q-btn
                flat
                round
                dense
                icon="delete"
                color="negative"
                @click="removeQuestion(questionIndex)"
                size="sm"
              >
                <q-tooltip>Eliminar pregunta</q-tooltip>
              </q-btn>
            </div>
          </div>

          <!-- Formulario de la pregunta -->
          <div class="row q-gutter-md q-mb-md">
            <div class="col-12 col-md-8">
              <q-input
                v-model="question.content"
                @update:model-value="(value) => onQuestionFieldChange(question, 'content', value)"
                label="Contenido de la pregunta"
                outlined
                dense
                type="textarea"
                rows="2"
                :rules="[(val) => !!val || 'El contenido es requerido']"
              />
            </div>
            <div class="col-12 col-md-2">
              <q-select
                v-model="question.type_control"
                label="Tipo de control"
                :options="typeControlOptions"
                outlined
                dense
                emit-value
                map-options
                @update:model-value="onTypeControlChange(question, $event)"
              />
            </div>
            <div class="col-12 col-md-1">
              <q-input
                v-model.number="question.order"
                @update:model-value="(value) => onQuestionFieldChange(question, 'order', value)"
                label="Orden"
                outlined
                dense
                type="number"
                min="1"
              />
            </div>
          </div>

          <!-- Configuraciones adicionales -->
          <div class="row q-gutter-md q-mb-md">
            <div class="col-auto">
              <q-checkbox
                v-model="question.is_required"
                @update:model-value="
                  (value) => onQuestionFieldChange(question, 'is_required', value)
                "
                label="Obligatoria"
                dense
              />
            </div>
            <div class="col-auto">
              <q-input
                v-model.number="question.score"
                @update:model-value="(value) => onQuestionFieldChange(question, 'score', value)"
                label="Puntaje"
                outlined
                dense
                type="number"
                min="0"
                style="width: 100px"
              />
            </div>
          </div>

          <!-- Opciones de respuesta (solo para Radio y Checkbox) -->
          <div v-if="question.type_control !== 'Text'">
            <div class="text-subtitle2 q-mb-sm">Opciones de respuesta</div>

            <div
              v-for="(option, optionIndex) in question.question_options"
              :key="option.id || `new-option-${questionIndex}-${optionIndex}`"
              class="row items-center q-mb-sm q-gutter-sm"
            >
              <div class="col-auto">
                <q-icon
                  :name="
                    question.type_control === 'Radio'
                      ? 'radio_button_unchecked'
                      : 'check_box_outline_blank'
                  "
                  size="sm"
                  color="grey-5"
                />
              </div>
              <div class="col">
                <q-input
                  v-model="option.option_value"
                  @update:model-value="
                    (value) => onOptionFieldChange(question.id, option, 'option_value', value)
                  "
                  :placeholder="`Opción ${optionIndex + 1}`"
                  outlined
                  dense
                  :rules="[(val) => !!val || 'La opción es requerida']"
                />
              </div>
              <div class="col-auto">
                <q-input
                  v-model.number="option.order"
                  @update:model-value="
                    (value) => onOptionFieldChange(question.id, option, 'order', value)
                  "
                  label="Orden"
                  outlined
                  dense
                  type="text"
                  maxlength="2"
                  min="1"
                  style="width: 80px"
                />
              </div>
              <div class="col-auto">
                <q-checkbox
                  v-model="option.is_correct"
                  @update:model-value="
                    (value) => onOptionFieldChange(question.id, option, 'is_correct', value)
                  "
                  label="Correcta"
                  dense
                  color="positive"
                />
              </div>
              <div class="col-auto">
                <q-btn
                  flat
                  round
                  dense
                  icon="delete"
                  color="negative"
                  @click="removeOption(questionIndex, optionIndex)"
                  size="sm"
                >
                  <q-tooltip>Eliminar opción</q-tooltip>
                </q-btn>
              </div>
            </div>

            <!-- Botón para agregar opción -->
            <div class="q-mt-sm">
              <q-btn
                flat
                icon="add"
                label="Agregar opción"
                color="primary"
                @click="addOption(questionIndex)"
                size="sm"
              />
            </div>
          </div>
        </q-card-section>
      </q-card>

      <!-- Botón para agregar pregunta al final -->
      <div class="text-center q-mt-lg" v-if="questions.length > 0">
        <q-btn
          flat
          icon="add"
          label="Agregar otra pregunta"
          color="primary"
          @click="addNewQuestion"
        />
      </div>

      <!-- Botones de acción -->
      <div class="row q-gutter-md q-mt-xl">
        <q-btn
          color="positive"
          icon="save"
          label="Guardar Pendientes"
          @click="savePendingChanges"
          :loading="saving"
          unelevated
        />
        <q-btn color="grey" icon="refresh" label="Recargar" @click="loadQuestions" outline />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useQuasar } from 'quasar'
import { useQuestionOperations } from './useQuestionOperations'

const $q = useQuasar()

const props = defineProps({
  testId: {
    type: Number,
    required: true,
  },
})

// Estados reactivos
const questions = ref([])
const test = ref(null)

// Opciones para el tipo de control
const typeControlOptions = [
  { label: 'Texto libre', value: 'Text' },
  { label: 'Opción múltiple (Radio)', value: 'Radio' },
  { label: 'Selección múltiple (Checkbox)', value: 'Checkbox' },
]

// Usar composable
const {
  loading,
  saving,
  getQuestions: fetchQuestions,
  deleteQuestion,
  deleteQuestionOption,
  batchCreateQuestions,
  batchCreateOptions,
  debouncedSaveQuestion,
  debouncedSaveOption,
} = useQuestionOperations()

// Funciones del componente
const loadQuestions = async () => {
  const response = await fetchQuestions(props.testId)
  questions.value = response.data || []
}

const addNewQuestion = () => {
  const newQuestion = {
    content: '',
    type_control: 'Radio',
    order: questions.value.length + 1,
    is_required: false,
    score: 1,
    question_options: [],
  }

  // Agregar opciones por defecto para Radio/Checkbox
  if (newQuestion.type_control !== 'Text') {
    newQuestion.question_options = [
      { option_value: '', order: 1, is_correct: false },
      { option_value: '', order: 2, is_correct: false },
    ]
  }

  questions.value.push(newQuestion)
}

const removeQuestion = async (questionIndex) => {
  const question = questions.value[questionIndex]

  if (question.id) {
    // Pregunta existente - confirmar eliminación
    $q.dialog({
      title: 'Confirmar eliminación',
      message: '¿Estás seguro de que deseas eliminar esta pregunta?',
      cancel: true,
      persistent: true,
    }).onOk(async () => {
      try {
        await deleteQuestion(props.testId, question.id)
        questions.value.splice(questionIndex, 1)
        $q.notify({
          type: 'positive',
          message: 'Pregunta eliminada correctamente',
        })
      } catch {
        $q.notify({
          type: 'negative',
          message: 'Error al eliminar la pregunta',
        })
      }
    })
  } else {
    // Pregunta nueva - eliminar directamente
    questions.value.splice(questionIndex, 1)
  }
}

const addOption = (questionIndex) => {
  const question = questions.value[questionIndex]
  const newOrder = question.question_options.length + 1

  question.question_options.push({
    option_value: '',
    order: newOrder,
    is_correct: false,
  })
}

const removeOption = async (questionIndex, optionIndex) => {
  const question = questions.value[questionIndex]
  const option = question.question_options[optionIndex]

  if (option.id && question.id) {
    // Opción existente - confirmar eliminación
    $q.dialog({
      title: 'Confirmar eliminación',
      message: '¿Estás seguro de que deseas eliminar esta opción?',
      cancel: true,
      persistent: true,
    }).onOk(async () => {
      try {
        await deleteQuestionOption(question.id, option.id)
        question.question_options.splice(optionIndex, 1)
        $q.notify({
          type: 'positive',
          message: 'Opción eliminada correctamente',
        })
      } catch {
        $q.notify({
          type: 'negative',
          message: 'Error al eliminar la opción',
        })
      }
    })
  } else {
    // Opción nueva - eliminar directamente
    question.question_options.splice(optionIndex, 1)
  }
}

const onTypeControlChange = (question, newType) => {
  if (newType === 'Text') {
    // Si cambió a Text, limpiar opciones
    question.question_options = []
  } else if (question.question_options.length === 0) {
    // Si cambió a Radio/Checkbox y no tiene opciones, agregar opciones por defecto
    question.question_options = [
      { option_value: '', order: 1, is_correct: false },
      { option_value: '', order: 2, is_correct: false },
    ]
  }

  // Guardar cambio inmediatamente para type_control
  if (question.id) {
    debouncedSaveQuestion(props.testId, question)
  }
}

// Funciones para manejo de cambios con debounce
const onQuestionFieldChange = (question, field, value) => {
  question[field] = value

  // Solo guardar si la pregunta ya existe (no es nueva)
  if (question.id) {
    debouncedSaveQuestion(props.testId, question)
  }
}

const onOptionFieldChange = (questionId, option, field, value) => {
  option[field] = value

  // Solo guardar si la opción ya existe (no es nueva)
  if (option.id && questionId) {
    debouncedSaveOption(questionId, option)
  }
}

// Nueva función para batch save de preguntas y opciones nuevas
const savePendingChanges = async () => {
  try {
    saving.value = true

    // Separar preguntas nuevas
    const newQuestions = questions.value.filter((q) => !q.id)

    // Validar todas las preguntas
    for (const question of questions.value) {
      if (!question.content.trim()) {
        $q.notify({
          type: 'negative',
          message: 'Todas las preguntas deben tener contenido',
        })
        return
      }

      if (question.type_control !== 'Text') {
        const validOptions = question.question_options.filter((opt) => opt.option_value.trim())
        if (validOptions.length < 2) {
          $q.notify({
            type: 'negative',
            message: 'Las preguntas de opción múltiple deben tener al menos 2 opciones válidas',
          })
          return
        }
      }
    }

    // Batch create para preguntas nuevas
    if (newQuestions.length > 0) {
      const createdQuestions = await batchCreateQuestions(props.testId, newQuestions)

      // Actualizar IDs de las preguntas creadas
      createdQuestions.data.forEach((createdQuestion, index) => {
        newQuestions[index].id = createdQuestion.id
      })

      // Crear opciones para las preguntas nuevas
      for (const question of newQuestions) {
        if (question.question_options.length > 0) {
          const validOptions = question.question_options.filter((opt) => opt.option_value.trim())
          if (validOptions.length > 0) {
            const createdOptions = await batchCreateOptions(question.id, validOptions)

            // Actualizar IDs de las opciones creadas
            createdOptions.data.forEach((createdOption, optIndex) => {
              validOptions[optIndex].id = createdOption.id
            })
          }
        }
      }
    }

    $q.notify({
      type: 'positive',
      message: 'Cambios guardados correctamente',
    })

    // Recargar para sincronizar
    await loadQuestions()
  } catch (error) {
    console.error('Error al guardar cambios:', error)
    $q.notify({
      type: 'negative',
      message: 'Error al guardar los cambios',
    })
  } finally {
    saving.value = false
  }
}

// Lifecycle
onMounted(() => {
  loadQuestions()
})
</script>

<style scoped>
.q-card {
  transition: all 0.3s ease;
}

.q-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
</style>
