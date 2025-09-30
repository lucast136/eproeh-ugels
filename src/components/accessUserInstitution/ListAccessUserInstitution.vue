<template>
  <div>
    <SingleTable
      ref="singleTable"
      :height="76"
      :columns="columns"
      title="Accesos de Usuarios a Instituciones Educativas"
      row-key="id"
      :url-get="`/educational-institutions/${props.instEduc.id}/accesses/search`"
      :url-del="`/educational-institutions/${props.instEduc.id}/accesses`"
      log-data=""
      @onAdd="
        // prettier-ignore
        recodrId[0].id = 0;
        refSingleForm.open(null)
      "
      :includes="[{ relation: 'user' }]"
      :filters="[{ field: 'educational_institution_id', operator: '=', value: props.instEduc.id }]"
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
    titleForm="Grado de Educación"
    :form-attributes="attrs"
    :urlAPI="`/educational-institutions/${props.instEduc.id}/accesses`"
    :id-value="recodrId[0].id"
    :userIdDefault="false"
    @onSaved="singleTable.updateRecords($event)"
  />
</template>
<script setup>
import { ref } from 'vue'
import singleForm from 'src/components/initialProject/forms/singleForm.vue'
import SingleTable from 'src/components/initialProject/tables/SingleTableV2.vue'

const emit = defineEmits(['selectedData'])
const refSingleForm = ref()
const singleTable = ref()
const recodrId = ref([{ id: 0 }])

const props = defineProps({
  instEduc: {
    type: Object,
    default: () => ({}),
  },
})

const attrs = ref([
  {
    Field: 'user_id',
    Type: 'select',
    label: 'usuario',
    dense: true,
    selectProps: {
      urlAPI: '/users/search',
      label: 'Usuario',
      optionValue: 'id',
      optionLabel: '',
      optionsContent: ['name', 'last_name'],
      charConcat: ', ',
      useInput: '',
      required: 'Seleccione un Usuario',
    },
    vModel: '',
    class: 'col-xs-12',
  },
  {
    Field: 'date_init',
    Type: 'date',
    label: 'Fecha Inicio',
    dense: true,
    rules: [],
    vModel: '',
    class: 'col-xs-12 col-sm-6',
  },
  {
    Field: 'date_end',
    Type: 'date',
    label: 'Fecha Fin',
    dense: true,
    rules: [],
    vModel: '',
    class: 'col-xs-12 col-sm-6',
  },

  {
    Field: 'access_level',
    Type: 'selectStatic',
    label: 'Nivel de Acceso',
    dense: true,
    optionValue: 'value',
    optionLabel: 'label',
    options: [
      { label: 'Lectura', value: 'read' },
      { label: 'Escritura', value: 'write' },
      { label: 'Administrador', value: 'admin' },
    ],
    rules: [(val) => !!val || 'Seleccione el Nivel de Acceso'],
    vModel: 'read',
    class: 'col-xs-12 col-sm-6',
  },
  {
    Field: 'can_access',
    Type: 'toggle',
    label: 'Puede Acceder',
    dense: true,
    rules: [],
    vModel: true,
    class: 'col-xs-12 col-sm-6',
  },
])

const columns = [
  {
    name: 'user_id',
    label: 'Usuario',
    align: 'left',
    field: (row) => (row.user?.name + ', ' + row.user?.last_name).toUpperCase(),
  },
  {
    name: 'date_init',
    label: 'Fecha Inicio',
    align: 'left',
    field: (row) => (row.date_init ? row.date_init.split('-').reverse().join('-') : ''),
  },
  {
    name: 'date_end',
    label: 'Fecha Fin',
    align: 'left',
    field: (row) => (row.date_end ? row.date_end.split('-').reverse().join('-') : ''),
  },
  {
    name: 'can_access',
    label: 'Puede Acceder',
    align: 'center',
    field: (row) => (row.can_access ? 'Sí' : 'No'),
  },
  {
    name: 'access_level',
    label: 'Nivel de Acceso',
    align: 'center',
    field: 'access_level',
  },
  {
    name: 'actions',
    label: 'Acciones',
    align: 'center',
    field: 'actions',
  },
]
</script>
