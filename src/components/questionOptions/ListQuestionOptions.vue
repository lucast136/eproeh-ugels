<template>
  <div>
    <SingleTable
      ref="singleTable"
      :height="70"
      :columns="columns"
      title="Resultados"
      row-key="id"
      log-data=""
      :url-get="`/question/${props.question.id}/options/search/`"
      :url-del="`/question/${props.question.id}/options`"
      @onAdd="
        // prettier-ignore
        recodrId[0].id = 0;
        refSingleForm.open(null)
      "
      @onEdit="
        // prettier-ignore
        recodrId = $event;
        refSingleForm.open($event[0])
      "
      @onCustomAction="customActions($event)"
    />
  </div>

  <singleForm
    ref="refSingleForm"
    titleForm="Opciones de la Pregunta"
    :form-attributes="attrs"
    :urlAPI="`/question/${props.question.id}/options`"
    :id-value="recodrId[0].id"
    @onSaved="singleTable.updateRecords($event)"
  />
</template>
<script setup>
import { ref } from 'vue'
import singleForm from 'src/components/initialProject/forms/singleForm.vue'
import SingleTable from 'src/components/initialProject/tables/SingleTableV2.vue'

const props = defineProps({
  question: {
    type: Object,
    default: () => ({}),
  },
})

const refSingleForm = ref()
const singleTable = ref()
const recodrId = ref([{ id: 0 }])
const rowData = ref({})
const dialogQuestionOptions = ref(false)

const attrs = ref([
  {
    Field: 'order',
    Type: 'text',
    label: 'Orden',
    maxlength: '2',
    dense: true,
    rules: [(val) => (val && val.length > 0) || 'Ingrese el Orden'],
    vModel: '',
    class: 'col-xs-12  col-md-4',
  },
  {
    Field: 'option_value',
    Type: 'textarea',
    label: 'Valor de Opción',
    dense: true,
    maxlength: '255',
    rules: [(val) => (val && val.length > 0) || 'Ingrese el Valor de Opción'],
    vModel: '',
    class: 'col-xs-12 col-md-4',
  },

  {
    Field: 'is_correct',
    Type: 'toggle',
    label: '¿Es Correcto?',
    dense: true,
    vModel: false,
    rules: [],
    class: 'col-xs-12  col-md-4',
  },
])

const columns = [
  {
    name: 'order',
    label: 'Orden',
    align: 'left',
    field: 'order',
  },
  {
    name: 'option_value',
    label: 'Valor de Opción',
    align: 'left',
    field: 'option_value',
  },
  {
    name: 'is_correct',
    label: '¿Es Correcto?',
    align: 'left',
    field: (row) => (row.is_correct ? 'Sí' : 'No'),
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
      dialogQuestionOptions.value = true
      break
    default:
      break
  }
}
</script>
