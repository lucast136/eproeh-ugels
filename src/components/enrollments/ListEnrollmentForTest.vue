<template>
  <SingleTable
    ref="singleTableRef"
    :height="76"
    :columns="columns"
    :btn-add="false"
    :btn-edit="false"
    :btn-remove="false"
    :btn-print="false"
    title="Alumnos Matriculados"
    row-key="id"
    :get-data-default="false"
    log-data=""
    :url-get="`/educational-institutions/${props.instEduc.id}/enrollments/search`"
    :url-del="`/educational-institutions/${props.instEduc.id}/enrollments`"
    :filters="[
      { field: 'academic_year_id', operator: '=', value: props.academicYearId },
      { field: 'education_grade_id', operator: '=', value: props.educationGradeId },
    ]"
    @onSelectRow="emit('onSelectRow', $event[0])"
  />
</template>
<script setup>
import { ref } from 'vue'
import SingleTable from 'src/components/initialProject/tables/SingleTableV2.vue'

const singleTableRef = ref(null)
const emit = defineEmits(['onSelectRow'])

const props = defineProps({
  instEduc: {
    type: Object,
    default: () => ({}),
  },
  academicYearId: {
    type: Number,
    default: 0,
  },
  educationGradeId: {
    type: Number,
    default: 0,
  },
})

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
]
const getEnrollments = () => {
  singleTableRef.value.getDataFromAPI()
}
defineExpose({
  getEnrollments,
})
</script>
