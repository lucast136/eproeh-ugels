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
      title="Evaluaciones"
      row-key="id"
      :custom-buttons="[
        { icon: 'help_center', size: 'sm', tooltip: 'Preguntas', event: 'questions' },
      ]"
      :get-data-default="false"
      log-data=""
      url-get="/tests/search"
      url-del="/tests"
      :filters="[{ field: 'academic_year_id', operator: '=', value: academicYear.id || 0 }]"
      :includes="[
        { relation: 'typeIE' },
        { relation: 'educationGrade' },
        { relation: 'categoryTest' },
      ]"
      @onAdd="newTest()"
      @onEdit="
        // prettier-ignore
        recodrId = $event;
        refSingleForm.open($event[0])
      "
      @onCustomAction="customActions($event)"
    />
  </div>
  <q-dialog v-model="dialogQuestions" maximized="">
    <q-card>
      <q-card-section class="row items-center justify-between">
        <div class="text-h6">Preguntas del Test: {{ rowData.name }}</div>
        <q-btn
          icon="close"
          color="primary"
          round
          size="sm"
          dense
          flat
          @click="dialogQuestions = false"
        />
      </q-card-section>
      <q-card-section class="q-pa-none">
        <!-- <ListQuestions :test="rowData" /> -->
        <QuestionOperation :test-id="rowData.id" />
      </q-card-section>
    </q-card>
  </q-dialog>

  <singleForm
    ref="refSingleForm"
    titleForm="Grado de Educación"
    :form-attributes="attrs"
    width="900px"
    urlAPI="/tests"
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
// import ListQuestions from '../questions/ListQuestions.vue'
import QuestionOperation from '../questionOperations/QuestionOperation.vue'

const $q = useQuasar()

const refSingleForm = ref()
const singleTable = ref()
const recodrId = ref([{ id: 0 }])
const academicYear = ref({})
const dialogQuestions = ref(false)
const rowData = ref({})

const attrs = ref([
  {
    Field: 'category_test_id',
    Type: 'select',
    label: 'Categoría',
    dense: true,
    selectProps: {
      urlAPI: '/category-tests/search',
      label: 'Categoría',
      optionValue: 'id',
      optionLabel: 'name',
      charConcat: ' - ',
      useInput: '',
      required: 'Categoría',
    },
    vModel: '',
    rows: 1,
    class: 'col-xs-12',
  },
  {
    Field: 'type_i_e_id',
    Type: 'select',
    label: 'Nivel:',
    dense: true,
    selectProps: {
      urlAPI: '/type-ies/search',
      label: 'Nivel',
      optionValue: 'id',
      optionLabel: 'name',
      useInput: '',
      required: 'Nivel',
    },
    vModel: '',
    class: 'col-xs-12 col-md-4',
  },
  {
    Field: 'education_grade_id',
    Type: 'select',
    label: 'Grado de Educación',
    dense: true,
    selectProps: {
      urlAPI: '/education-grades/search',
      label: 'Grado de Educación',
      optionValue: 'id',
      optionLabel: 'name',
      optionsContent: ['name', 'description'],
      charConcat: ' - ',
      useInput: '',
      required: 'Grado de Educación',
    },
    vModel: '',
    rows: 1,
    class: 'col-xs-12 col-md-4',
  },

  {
    Field: 'subject_id',
    Type: 'select',
    dense: true,
    selectProps: {
      urlAPI: '/subjects/search',
      label: 'Asignatura',
      optionValue: 'id',
      optionLabel: 'name',
      optionsContent: ['name', 'description'],
      charConcat: ' - ',
      useInput: '',
      required: 'Asignatura',
    },
    vModel: '',
    rows: 1,
    class: 'col-xs-12 col-md-4',
  },
  {
    Field: 'name',
    Type: 'textarea',
    label: 'Nombre del Test',
    dense: true,
    maxlength: '150',
    rules: [(val) => (val && val.length > 0) || 'Ingrese el Nombre'],
    vModel: '',
    class: 'col-xs-12',
  },
  {
    Field: 'description',
    Type: 'textarea',
    label: 'Descripción',
    dense: true,
    maxlength: '250',
    rules: [],
    vModel: '',
    class: 'col-xs-12',
  },
  {
    Field: 'date_initial',
    Type: 'datetime-local',
    label: 'Fecha Inicial',
    dense: true,
    maxlength: '150',
    rules: [(val) => (val && val.length > 0) || 'Ingrese la Fecha Inicial'],
    vModel: '',
    class: 'col-xs-12 col-md-4',
  },
  {
    Field: 'date_end',
    Type: 'datetime-local',
    label: 'Fecha Final',
    dense: true,
    maxlength: '150',
    rules: [(val) => (val && val.length > 0) || 'Ingrese la Fecha Final'],
    vModel: '',
    class: 'col-xs-12 col-md-4',
  },

  {
    Field: 'academic_year_id',
    vModel: null,
  },
])

const columns = [
  {
    name: 'category_test_id',
    label: 'Categoría',
    align: 'left',
    field: (row) => (row.category_test ? row.category_test.name : '-'),
  },
  {
    name: 'type_i_e_id',
    label: 'Nivel',
    align: 'left',
    field: (row) => (row.type_i_e ? row.type_i_e.name : '-'),
  },
  {
    name: 'education_grade_id',
    label: 'Grado de Educación',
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
    label: 'Nombre',
    align: 'left',
    field: 'name',
  },
  {
    name: 'description',
    label: 'Descripción',
    align: 'left',
    field: 'description',
  },
  {
    name: 'actions',
    label: 'Acciones',
    align: 'center',
    field: 'actions',
  },
]

const customActions = (event) => {
  console.log('evento custom', event)
  switch (event.action) {
    case 'questions':
      rowData.value = event.selectedRow[0]
      dialogQuestions.value = true
      break
    default:
      break
  }
}
const newTest = () => {
  if (academicYear.value.id) {
    attrs.value.find((attr) => attr.Field === 'academic_year_id').vModel = academicYear.value.id
    // prettier-ignore
    recodrId.value[0].id = 0;
    refSingleForm.value.open(null)
  } else {
    $q.notify({
      type: 'negative',
      message: 'Seleccione el Año Académico',
      position: 'top',
    })
  }
}

const getTests = () => {
  // console.log(academicYear.value, educationGrade.value)
  if (academicYear.value.id) {
    singleTable.value.getDataFromAPI()
  }
}
</script>
