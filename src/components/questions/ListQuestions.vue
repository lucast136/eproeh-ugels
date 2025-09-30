<template>
  <div>
    <SingleTable
      ref="singleTable"
      :height="76"
      :columns="columns"
      title="Resultados"
      row-key="id"
      log-data=""
      :url-get="`/tests/${props.test.id}/questions/search/`"
      :url-del="`/tests/${props.test.id}/questions`"
      @onAdd="
        // prettier-ignore
        recodrId[0].id = 0;
        refSingleForm.open(null)
      "
      :custom-buttons="[
        { icon: 'checklist', size: 'sm', tooltip: 'Opciones', event: 'questionOptions' },
      ]"
      @onEdit="
        // prettier-ignore
        recodrId = $event;

        refSingleForm.open($event[0])
      "
      @onCustomAction="customActions($event)"
    />
  </div>
  <q-dialog v-model="dialogQuestionOptions" persistent="">
    <q-card>
      <q-card-section class="row justify-between">
        <div class="col-xs-10 text-h6">Opciones de la Pregunta: {{ rowData.content }}</div>
        <q-btn
          icon="close"
          color="primary"
          round
          size="sm"
          dense
          flat
          @click="dialogQuestionOptions = false"
        />
      </q-card-section>
      <q-card-section class="q-pa-none">
        <ListQuestionOptions :question="rowData" />
      </q-card-section>
    </q-card>
  </q-dialog>

  <singleForm
    ref="refSingleForm"
    titleForm="Grado de Educación"
    :form-attributes="attrs"
    :urlAPI="`/tests/${props.test.id}/questions`"
    :id-value="recodrId[0].id"
    @onSaved="singleTable.updateRecords($event)"
  />
</template>
<script setup>
import { ref } from 'vue'
import singleForm from 'src/components/initialProject/forms/singleForm.vue'
import SingleTable from 'src/components/initialProject/tables/SingleTableV2.vue'
import ListQuestionOptions from '../questionOptions/ListQuestionOptions.vue'

const props = defineProps({
  test: {
    type: Object,
    default: () => ({}),
  },
})

const refSingleForm = ref(null)
const singleTable = ref()
const recodrId = ref([{ id: 0 }])
const rowData = ref({})
const dialogQuestionOptions = ref(false)

const attrs = ref([
  {
    Field: 'content',
    Type: 'textarea',
    label: 'Contenido',
    dense: true,
    maxLength: 255,
    vModel: '',
    class: 'col-xs-12 col-md-9',
    rules: [(val) => (val && val.length > 0) || 'Ingrese el Contenido'],
  },
  {
    Field: 'order',
    Type: 'number',
    label: 'Orden',
    dense: true,
    vModel: '',
    maxLength: 2,
    rows: 1,
    class: 'col-xs-12 col-md-3',
    rules: [(val) => (val && val.length > 0) || 'Ingrese el Orden'],
  },
  {
    Field: 'type_control',
    Type: 'selectStatic',
    label: 'Tipo de Control',
    dense: true,
    options: [
      { label: 'Texto', value: 'Text' },
      { label: 'Opción Multiple', value: 'Radio' },
      { label: 'Cajas de Selección', value: 'Checkbox' },
    ],
    optionValue: 'value',
    optionLabel: 'label',
    vModel: '',
    class: 'col-xs-12 col-md-4',
    rules: [(val) => !!val || 'Seleccione el Tipo de Control'],
  },
  {
    Field: 'score',
    Type: 'number',
    label: 'Puntaje',
    dense: true,
    vModel: '',
    rows: 1,
    class: 'col-xs-12 col-md-4',
    rules: [(val) => (val && val.length > 0) || 'Ingrese el Puntaje'],
  },
  {
    Field: 'is_required',
    Type: 'toggle',
    label: '¿Requerido?',
    dense: true,
    vModel: true,
    class: 'col-xs-12 col-md-4',
    rules: [],
  },
])

const columns = [
  {
    name: 'content',
    label: 'Contenido',
    align: 'left',
    field: 'content',
  },
  {
    name: 'type_control',
    label: 'Tipo de Control',
    align: 'left',
    field: 'type_control',
  },
  {
    name: 'order',
    label: 'Orden',
    align: 'left',
    field: 'order',
  },
  {
    name: 'is_required',
    label: '¿Requerido?',
    align: 'left',
    field: (row) => (row.is_required ? 'Sí' : 'No'),
  },
  {
    name: 'score',
    label: 'Puntaje',
    align: 'left',
    field: 'score',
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
    case 'questionOptions':
      rowData.value = event.selectedRow[0]
      dialogQuestionOptions.value = true
      break
    default:
      break
  }
}
</script>
