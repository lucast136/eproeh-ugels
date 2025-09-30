<template>
  <div>
    <q-list class="row items-center">
      <q-item class="col-xs-12 col-md-6">
        <q-item-section>
          <SingleSelectV2
            label="Periodo Académico"
            urlAPI="/academic-years/search"
            option-value="id"
            option-label="year"
            @onSelectionchanged="
              // prettier-ignore
              academicYear = $event;
              getEnrollmentStudents()
            "
          />
        </q-item-section>
      </q-item>
      <q-item class="col-xs-12 col-md-6">
        <q-item-section>
          <SingleSelectV2
            label="Grado"
            urlAPI="/education-grades/search"
            option-value="id"
            option-label="name"
            :options-content="['name', 'description']"
            char-concat=" - "
            @onSelectionchanged="
              // prettier-ignore
              educationGrade = $event;
              getEnrollmentStudents()
            "
          />
        </q-item-section>
      </q-item>
    </q-list>
    <SingleTable
      ref="singleTable"
      :height="76"
      :columns="columns"
      title="Resultados"
      row-key="id"
      :get-data-default="false"
      log-data=""
      :url-get="`/educational-institutions/${props.instEduc.id}/enrollments/search`"
      :url-del="`/educational-institutions/${props.instEduc.id}/enrollments`"
      :filters="[
        { field: 'academic_year_id', operator: '=', value: academicYear.id || 0 },
        { field: 'education_grade_id', operator: '=', value: educationGrade.id || 0 },
      ]"
      @onAdd="newEnrollment()"
      @onEdit="
        // prettier-ignore
        recodrId = $event;
        refSingleForm.open($event[0])
      "
    />
  </div>
  <singleForm
    ref="refSingleForm"
    titleForm="Matrícula de Estudiante"
    :form-attributes="attrs"
    :urlAPI="`/educational-institutions/${props.instEduc.id}/enrollments`"
    :id-value="recodrId[0].id"
    @onSaved="singleTable.updateRecords($event)"
  />
</template>
<script setup>
import { ref } from 'vue'
import singleForm from 'src/components/initialProject/forms/singleForm.vue'
import SingleTable from 'src/components/initialProject/tables/SingleTableV2.vue'
import SingleSelectV2 from '../initialProject/selects/SingleSelectV2.vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const props = defineProps({
  instEduc: {
    type: Object,
    default: () => ({}),
  },
})

const refSingleForm = ref()
const singleTable = ref()
const recodrId = ref([{ id: 0 }])
const academicYear = ref({})
const educationGrade = ref({})

const attrs = ref([
  {
    Field: 'student_id',
    Type: 'select',
    label: 'ID Estudiante',
    dense: true,
    selectProps: {
      urlAPI: '/students/search',
      label: 'Estudiante',
      optionValue: 'id',
      optionLabel: '',
      optionsContent: ['dni', 'first_name', 'last_name'],
      charConcat: ', ',
      useInput: '',
      required: 'Seleccione un Estudiante',
    },
    vModel: '',
    rows: 1,
    class: 'col-xs-12',
  },
  {
    Field: 'enrollment_date',
    Type: 'date',
    label: 'Fecha de Matrícula',
    dense: true,
    maxlength: '10',
    rules: [],
    vModel: '',
    rows: 1,
    class: 'col-xs-12',
  },
  {
    Field: 'academic_year_id',
    vModel: null,
  },
  { Field: 'education_grade_id', vModel: null },
])

const columns = [
  {
    name: 'student_id',
    label: 'Estudiante',
    align: 'left',
    field: (row) =>
      (
        row.student.dni +
        ' - ' +
        row.student.first_name +
        ', ' +
        row.student.last_name
      ).toUpperCase(),
  },
  {
    name: 'enrollment_date',
    label: 'Fecha de Matrícula',
    align: 'left',
    field: (row) => (row.enrollment_date ? row.enrollment_date.split('-').reverse().join('-') : ''),
  },
  {
    name: 'actions',
    label: 'Acciones',
    align: 'center',
    field: 'actions',
  },
]

const newEnrollment = () => {
  if (academicYear.value.id && educationGrade.value.id) {
    attrs.value[2].vModel = academicYear.value.id
    attrs.value[3].vModel = educationGrade.value.id
    // prettier-ignore
    recodrId.value[0].id = 0;
    refSingleForm.value.open(null)
  } else {
    $q.notify({
      type: 'negative',
      message: 'Seleccione el Año Académico y el Grado para registrar una Matrícula',
      position: 'top',
    })
  }
}

const getEnrollmentStudents = () => {
  // console.log(academicYear.value, educationGrade.value)
  if (academicYear.value.id && educationGrade.value.id) {
    singleTable.value.getDataFromAPI()
  }
}
</script>
