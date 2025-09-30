<template>
  <q-page
    :style="Dark.isActive ? 'border-left: solid 1px #4D515A;' : 'border-left: solid 1px #EEEEEE;'"
    :class="Dark.isActive ? 'bg-dark' : 'bg-grey-3'"
    class="q-scroll fit q-pt-xs"
  >
    <q-card class="q-ma-xs">
      <q-card-section
        style="max-height: 50px"
        class="row bg-accent items-center justify-between text-shadow q-py-xs q-px-md text-white"
      >
        <div class="text-subtitle1 text-bold text-center">
          Registro de Respuestas de la Evaluación
        </div>
        <SingleSelectV2
          ref="selectAcademicYearRef"
          url-a-p-i="/academic-years/search"
          label="Año Académico"
          option-label="year"
          option-value="id"
        />
      </q-card-section>
      <q-card-section class="row q-pa-none">
        <div class="col-xs-12 col-md-5">
          <ListEducationalInstitutions @on-select-row="selectedEducationalInstitution($event)" />
        </div>
        <div class="col-xs-12 col-md-7">
          <ListTestAvaibles
            ref="listTestAvaiblesRef"
            :academic-year="academicYear"
            :typeIEId="typeIEId"
            @answersRegister="answersRegister($event)"
          />
        </div>
      </q-card-section>
    </q-card>
    <q-dialog v-model="dialogAnswersRegister" maximized="" @hide="enrollmentSelected = { id: 0 }">
      <q-card>
        <q-card-section class="bg-primary q-py-sm text-white">
          <div class="row">
            <div class="text-h6">Registro de Respuestas:</div>
            <q-space></q-space>
            <q-btn
              icon="close"
              @click="dialogAnswersRegister = false"
              size="sm"
              color="negative"
              round
            ></q-btn>
          </div>
          <div class="row text-subtitle1 q-gutter-md">
            <span class="col ellipsis"
              ><strong>I. E. : </strong>{{ educationalInsitution.name }}</span
            >
            <span class="col ellipsis"><strong>Evualuación:</strong> {{ test.name }}</span>
            <span class="col ellipsis"><strong>Periodo: </strong> {{ academicYear.year }}</span>
          </div>
        </q-card-section>
        <q-card-section class="row justify-start q-gutter-sm q-pa-xs bg-deep-purple-6">
          <div class="text-h6 text-white">Estados:</div>
          <q-btn
            :disable="statusTestInstitution.started"
            @click="startedStatusTestInstitution()"
            color="positive"
            size="11px"
            label="Iniciar Registros"
            icon="rocket_launch"
          />
          <q-btn
            color="negative"
            :disable="statusTestInstitution.completed"
            size="11px"
            label="Finalizar Registros"
            @click="setCompletedStatusTestInstitution(statusTestInstitution.id)"
            icon="done_all"
          />
          <!-- <q-btn color="negative" size="11px" label="Rechazar" icon="block" /> -->
        </q-card-section>
        <q-card-section class="row q-pt-xs items-start">
          <div class="col-xs-12 col-md-4">
            <ListEnrollmentForTest
              ref="listEnrollmentForTestRef"
              :inst-educ="educationalInsitution"
              :academicYearId="test.academic_year_id"
              :educationGradeId="test.education_grade_id"
              @onSelectRow="enrollmentSelected = $event"
            />
          </div>
          <div class="col-xs-12 col-md-8">
            <ListQuestionsWithAnswers
              :started="!statusTestInstitution.started"
              :completed="statusTestInstitution.completed"
              :test-id="test.id"
              :enrollment-id="enrollmentSelected.id"
            />
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { Dark } from 'quasar'
import ListEducationalInstitutions from 'src/components/answers/ListEducationalInstitutions.vue'
import ListQuestionsWithAnswers from 'src/components/answers/ListQuestionsWithAnswers.vue'
import ListTestAvaibles from 'src/components/answers/ListTestAvaibles.vue'
import ListEnrollmentForTest from 'src/components/enrollments/ListEnrollmentForTest.vue'
import SingleSelectV2 from 'src/components/initialProject/selects/SingleSelectV2.vue'
import { useAcademicYear } from 'src/composables/useAcademicYear'
import { useStatusTestInstitution } from 'src/composables/useStatusTestInsitution'
import { nextTick, onMounted, ref } from 'vue'

const { getAcademicYearDefault } = useAcademicYear()
const {
  getStatusTestInstitution,
  setStartedStatusTestInstitution,
  setCompletedStatusTestInstitution,
} = useStatusTestInstitution()

const selectAcademicYearRef = ref(null)
const listTestAvaiblesRef = ref(null)
const listEnrollmentForTestRef = ref(null)
const enrollmentSelected = ref({ id: 0 })

const typeIEId = ref(0)
const dialogAnswersRegister = ref(false)
const educationalInsitution = ref({})
const statusTestInstitution = ref({
  id: 0,
  test_id: 0,
  educational_institution_id: 0,
  started: false,
  in_progress: false,
  completed: false,
  rejected: false,
  observations: '-',
})
const test = ref({ id: 0 })

const academicYear = ref({})
onMounted(async () => {
  academicYear.value = await getAcademicYearDefault()
  selectAcademicYearRef.value.setSelectedValue(academicYear.value)
})

const selectedEducationalInstitution = (IE) => {
  // console.log(IE)
  if (IE) {
    educationalInsitution.value = IE.educational_institution

    typeIEId.value = IE.educational_institution.institution_characteristic.type_i_e_id
    listTestAvaiblesRef.value.getTestsAvaible()
  } else {
    listTestAvaiblesRef.value.clearData()
    typeIEId.value = 0
    educationalInsitution.value = {}
  }
}
//funcion que registra en el status del test
const startedStatusTestInstitution = async () => {
  //obtener esl status del test por institucion educativa
  statusTestInstitution.value = await setStartedStatusTestInstitution(
    test.value.id,
    educationalInsitution.value.id,
  )
  console.log('estado del test', statusTestInstitution.value)
}

const answersRegister = async (testev) => {
  //obtener esl status del test por institucion educativa
  statusTestInstitution.value = await getStatusTestInstitution(
    testev.id,
    educationalInsitution.value.id,
  )
  console.log('estado del test', statusTestInstitution.value)
  test.value = testev
  dialogAnswersRegister.value = true
  nextTick(() => {
    listEnrollmentForTestRef.value.getEnrollments()
  })
}
</script>
