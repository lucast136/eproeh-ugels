<template>
  <div>
    <div class="row item-center justify-end q-pt-lg">
      <SingleSelectV2
        label="Periodo Académico"
        urlAPI="/academic-years/search"
        option-value="id"
        option-label="year"
        @onSelectionchanged="
          // prettier-ignore
          academicYear = $event;
          getTests()
        "
      />
    </div>
    <SingleTable
      ref="singleTable"
      :height="71"
      :columns="columns"
      title="Avance de las I. E. en las Evaluaciones"
      row-key="id"
      :custom-buttons="[
        { icon: 'help_center', size: 'sm', tooltip: 'Preguntas', event: 'questions' },
      ]"
      :get-data-default="false"
      log-data=""
      url-get="/educational-institutions/search"
      :includes="[
        { relation: 'attentionForm' },
        { relation: 'locality.district' },
        { relation: 'institutionCharacteristic.typeIE' },
      ]"
      :aggregates="[
        {
          relation: 'enrollments',
          type: 'count',
        },
      ]"
      :scopes="[
        {
          name: 'WithTestsCount',
          parameters: ['1'],
        },
        {
          name: 'WithStatusTestsInProgressOrdered',
          parameters: ['1'],
        },
        {
          name: 'WithStatusTestsCompletedOrdered',
          parameters: ['desc', '1'],
        },
      ]"
      @onEdit="
        // prettier-ignore
        recodrId = $event;
        refSingleForm.open($event[0])
      "
      @onCustomAction="customActions($event)"
    />
  </div>
</template>
<script setup>
import { ref } from 'vue'
// import singleForm from 'src/components/initialProject/forms/singleForm.vue'
import SingleTable from 'src/components/initialProject/tables/SingleTableV2.vue'
import SingleSelectV2 from '../initialProject/selects/SingleSelectV2.vue'
// import { useQuasar } from 'quasar'
// import ListQuestions from '../questions/ListQuestions.vue'
// import QuestionOperation from '../questionOperations/QuestionOperation.vue'

// const $q = useQuasar()

// const props = defineProps({
//   typeIEId: {
//     type: Number,
//     required: true,
//   },
// })

const refSingleForm = ref()
const singleTable = ref()
const recodrId = ref([{ id: 0 }])
const academicYear = ref({})

const columns = [
  {
    name: 'modular_code',
    label: 'Cód. Mod.',
    align: 'left',
    field: 'modular_code',
  },
  {
    name: 'name',
    label: 'Nombre',
    align: 'left',
    field: 'name',
  },
  {
    name: 'locality',
    label: 'Distrito',
    align: 'left',
    field: (row) => row.locality.district.name,
  },
  {
    name: 'type_ie',
    label: 'Nivel',
    align: 'left',
    field: (row) => row.institution_characteristic.type_i_e.name || '-',
  },
  {
    name: 'enrollments_count',
    label: 'Alumnos',
    align: 'center',
    field: 'enrollments_count',
  },
  {
    name: 'progress',
    label: 'Progresos',
    align: 'center',
    field: (row) => row.status_test_institutions_in_progress_count + ' / ' + row.tests_count,
  },
  {
    name: 'completed',
    label: 'Completados',
    align: 'center',
    field: (row) => row.status_test_institutions_completed_count + ' / ' + row.tests_count,
  },
]

const getTests = () => {
  // console.log(academicYear.value, educationGrade.value)
  if (academicYear.value.id) {
    singleTable.value.getDataFromAPI()
  }
}
</script>
