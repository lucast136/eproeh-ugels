<template>
  <div>
    <SingleTable
      ref="singleTableRef"
      :btn-add="false"
      :btn-edit="false"
      :btn-remove="false"
      :btn-print="false"
      :btn-search="false"
      :height="74"
      :columns="columns"
      :get-data-default="false"
      title="Evaluaciones"
      row-key="id"
      log-data=""
      url-get="/tests/search"
      url-del="/tests"
      :custom-buttons="[
        {
          icon: 'quiz',
          color: 'warning',
          label: 'Registrar Respuestas',
          event: 'answersRegister',
          tooltip: 'Registrar Respuestas',
          size: 'sm',
        },
      ]"
      :filters="[
        { field: 'academic_year_id', operator: '=', value: props.academicYear.id || 0 },
        {
          field: 'type_i_e_id',
          operator: '=',
          value: props.typeIEId,
        },
      ]"
      :includes="[{ relation: 'typeIE' }, { relation: 'educationGrade' }]"
      @onCustomAction="customEventActions($event)"
    />
  </div>
</template>
<script setup>
import { ref } from 'vue'
import SingleTable from 'src/components/initialProject/tables/SingleTableV2.vue'

const emit = defineEmits(['answersRegister'])

const singleTableRef = ref(null)
// const rowData = ref({})

const props = defineProps({
  academicYear: {
    type: Object,
    required: true,
  },
  typeIEId: {
    type: Number,
    required: true,
  },
})

const columns = [
  {
    name: 'type_i_e_id',
    label: 'Nivel IE',
    align: 'left',
    field: (row) => (row.type_i_e ? row.type_i_e.name : '-'),
  },
  {
    name: 'education_grade_id',
    label: 'Grado',
    align: 'left',
    field: (row) =>
      row.education_grade ? row.education_grade.name + ' - ' + row.education_grade.description : '',
  },
  {
    name: 'subject_id',
    label: 'Asignatura',
    align: 'left',
    field: (row) => row.subject?.name || '',
  },
  {
    name: 'name',
    label: 'Evaluación',
    align: 'left',
    field: 'name',
  },
  // {
  //   name: 'description',
  //   label: 'Descripción',
  //   align: 'left',
  //   field: 'description',
  // },
  // {
  //   name: 'actions',
  //   label: 'Acciones',
  //   align: 'center',
  //   field: 'actions',
  // },
]

const customEventActions = (event) => {
  // console.log('event ', event)
  switch (event.action) {
    case 'answersRegister':
      emit('answersRegister', event.selectedRow[0])
      break
    default:
  }
}

const getTestsAvaible = () => {
  singleTableRef.value.getDataFromAPI()
}
const clearData = () => {
  singleTableRef.value.clearData()
}
defineExpose({
  getTestsAvaible,
  clearData,
})
</script>
