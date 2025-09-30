<template>
  <!--  -->
  <div>
    <SingleTable
      ref="singleTable"
      :height="84"
      :columns="columns"
      log-data=""
      title="Estudiantes"
      row-key="id"
      url-get="/students/search"
      url-del="/students"
      @onAdd="
        // prettier-ignore
        recodrId[0].id = 0;
        refSingleForm.open(null)
      "
      :filters="[{ field: 'user_id', operator: '=', value: appStore.dataUser.id }]"
      @onEdit="
        // prettier-ignore
        recodrId = $event;
        refSingleForm.open($event[0])
      "
      @onSelectRow="emit('selectedData', $event)"
    />
  </div>
  <singleForm
    ref="refSingleForm"
    titleForm="Estudiante"
    :form-attributes="attrs"
    urlAPI="/students"
    :id-value="recodrId[0].id"
    @onSaved="singleTable.updateRecords($event)"
  />
</template>
<script setup>
import { ref } from 'vue'
import singleForm from 'src/components/initialProject/forms/singleForm.vue'
import SingleTable from 'src/components/initialProject/tables/SingleTableV2.vue'
import { useAppStore } from 'src/stores/useAppStore'

const emit = defineEmits(['selectedData'])
const appStore = useAppStore()

const refSingleForm = ref()
const singleTable = ref()
const recodrId = ref([{ id: 0 }])

const attrs = ref([
  {
    Field: 'dni',
    Type: 'text',
    label: 'DNI',
    dense: true,
    maxlength: '8',
    rules: [
      (val) => (val && val.length > 0) || 'Ingrese el DNI',
      (val) => /^\d+$/.test(val) || 'Solo se permiten números',
    ],
    vModel: '',
    rows: 1,
    class: 'col-xs-12 col-md-6',
  },
  {
    Field: 'first_name',
    Type: 'text',
    label: 'Nombres',
    dense: true,
    maxlength: '100',
    rules: [(val) => (val && val.length > 0) || 'Ingrese los Nombres'],
    vModel: '',
    rows: 1,
    class: 'col-xs-12 col-md-6',
  },
  {
    Field: 'last_name',
    Type: 'text',
    label: 'Apellidos',
    dense: true,
    maxlength: '100',
    rules: [(val) => (val && val.length > 0) || 'Ingrese los Apellidos'],
    vModel: '',
    rows: 1,
    class: 'col-xs-12 col-md-6',
  },
  {
    Field: 'birth_date',
    Type: 'date',
    label: 'Fecha de Nacimiento',
    dense: true,
    rules: [],
    vModel: '',
    class: 'col-xs-12 col-md-6',
  },
  {
    Field: 'gender',
    Type: 'selectStatic',
    label: 'Género',
    dense: true,
    rules: [(val) => !!val || 'Seleccione un Género'],
    vModel: '',
    optionValue: 'value',
    optionLabel: 'label',
    options: [
      { label: 'Masculino', value: 'Masculino' },
      { label: 'Femenino', value: 'Femenino' },
    ],
    class: 'col-xs-12 col-md-6',
  },
])

const columns = [
  {
    name: 'dni',
    label: 'DNI',
    align: 'left',
    field: 'dni',
  },
  {
    name: 'first_name',
    label: 'Nombres',
    align: 'left',
    field: 'first_name',
  },
  {
    name: 'last_name',
    label: 'Apellidos',
    align: 'left',
    field: 'last_name',
  },
  {
    name: 'birth_date',
    label: 'Fecha de Nacimiento',
    align: 'center',
    field: 'birth_date',
    format: (val) => (val ? new Date(val).toLocaleDateString() : ''),
  },
  {
    name: 'gender',
    label: 'Género',
    align: 'center',
    field: 'gender',
  },
  {
    name: 'actions',
    label: 'Acciones',
    align: 'center',
    field: 'actions',
  },
]
</script>
