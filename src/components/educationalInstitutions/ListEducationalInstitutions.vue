<template>
  <div>
    <SingleTable
      ref="singleTable"
      :height="84"
      :columns="columns"
      title="Instituciones Educativas"
      row-key="id"
      log-data=""
      url-get="/educational-institutions/search"
      url-del="/educational-institutions"
      :filters="[
        { field: 'institutionAccesses.user_id', operator: '=', value: appStore.dataUser.id },
      ]"
      :custom-buttons="[
        {
          icon: 'switch_access_shortcut_add',
          color: 'teal',
          tooltip: 'Accesos de Usarios',
          size: 'sm',
          event: 'accessUser',
        },
        {
          icon: 'how_to_reg',
          color: 'positive',
          tooltip: 'Matricular Estudiantes',
          size: 'sm',
          event: 'enrollStudents',
        },
        {
          icon: 'calculate',
          color: 'secondary',
          event: 'progressTests',
          tooltip: 'Verificar Avance de Evaluaciones',
          size: 'sm',
        },
      ]"
      :includes="[
        { relation: 'attentionForm' },
        { relation: 'locality' },
        { relation: 'locality.district' },
        { relation: 'locality.district.province' },
        { relation: 'institutionCharacteristic.typeIE' },
      ]"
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
      @onCustomAction="customEventActions($event)"
    />
  </div>
  <!-- dialgo para verificar la lista de usuarios que tienen acceso a una escuela -->
  <q-dialog v-model="dialogAccessUser" persistent>
    <q-card style="width: 800px; max-width: 99vw" class="q-pa-none">
      <div class="row justify-end">
        <q-btn
          icon="close"
          color="primary"
          round
          size="sm"
          dense
          flat
          @click="dialogAccessUser = false"
          class="q-mt-sm q-mr-sm"
        />
      </div>
      <q-card-section class="q-pa-none">
        <ListAccessUserInstitution :inst-educ="rowData" />
      </q-card-section>
    </q-card>
  </q-dialog>
  <!-- dialog para verificar los matriculados a la escuela -->
  <q-dialog v-model="dialogEnrollStudents" persistent maximized="">
    <q-card class="q-pa-none">
      <q-card-section class="row justify-between bg-secondary text-white text-shadow q-py-xs">
        <div class="text-h6">Matriculados en {{ rowData.name }}</div>
        <q-btn
          icon="close"
          color="white"
          round
          size="sm"
          dense
          flat
          @click="dialogEnrollStudents = false"
          class="q-mt-sm q-mr-sm"
        />
      </q-card-section>
      <q-card-section class="q-pa-none">
        <ListEnrollmentStudents :inst-educ="rowData" />
      </q-card-section>
    </q-card>
  </q-dialog>
  <!-- dialog para realizar el seguimiento y avance de los tests reportados -->
  <!-- <q-dialog v-model="dialogResults" persistent maximized="">
    <q-card class="q-pa-none">
      <q-card-section class="row justify-between bg-secondary text-white text-shadow q-py-xs">
        <div class="text-h6">Resultados de Evaluaciones en {{ rowData.name }}</div>
        <q-btn
          icon="close"
          color="white"
          round
          size="sm"
          dense
          flat
          @click="dialogResults = false"
          class="q-mt-sm q-mr-sm"
        />
      </q-card-section>
      <q-card-section class="q-pa-none">
        <ListTests :type-i-e-id="rowData.institution_characteristic.type_i_e.id ?? 0" />
      </q-card-section>
    </q-card>
  </q-dialog> -->

  <singleForm
    ref="refSingleForm"
    width="800px"
    titleForm="Grado de Educación"
    :form-attributes="attrs"
    urlAPI="/educational-institutions"
    :id-value="recodrId[0].id"
    @onSaved="singleTable.updateRecords($event)"
  />
</template>
<script setup>
import { ref } from 'vue'
import singleForm from 'src/components/initialProject/forms/singleForm.vue'
import SingleTable from 'src/components/initialProject/tables/SingleTableV2.vue'
import ListAccessUserInstitution from '../accessUserInstitution/ListAccessUserInstitution.vue'
import { useAppStore } from 'src/stores/useAppStore'
import ListEnrollmentStudents from '../enrollments/ListEnrollmentStudents.vue'
// import ListTests from '../resultsHistory/ListIEProgress.vue'

const appStore = useAppStore()

const refSingleForm = ref()
const singleTable = ref()
const recodrId = ref([{ id: 0 }])
const rowData = ref({ id: 0 })

const dialogAccessUser = ref(false)
const dialogEnrollStudents = ref(false)
// const dialogResults = ref(false)

const attrs = ref([
  {
    Field: 'locality_id',
    Type: 'select',
    dense: true,
    selectProps: {
      urlAPI: '/localities/search',
      label: 'Localidad',
      optionValue: 'id',
      optionLabel: '',
      optionsContent: ['name', 'district.name', 'district.province.name'],
      charConcat: ' / ',
      useInput: '',
      required: 'Localidad',
    },
    class: 'col-xs-12 col-md-8',
  },
  {
    Field: 'management_type_id',
    Type: 'select',
    label: 'Tipo de Gestión',
    dense: true,
    selectProps: {
      urlAPI: '/management-types/search',
      label: 'Tipo de Gestión',
      optionValue: 'id',
      optionLabel: 'name',
      useInput: true,
      required: 'Tipo de Gestión',
    },
    vModel: '',
    class: 'col-xs-12 col-md-4',
  },
  {
    Field: 'institution_characteristic_id',
    Type: 'select',
    label: 'Tipo IE',
    dense: true,
    selectProps: {
      urlAPI: '/institution-characteristics/search',
      label: 'Tipo IE',
      optionValue: 'id',
      includes: [{ relation: 'typeIE' }],
      optionsContent: ['name', 'type_i_e.name'],
      charConcat: ' - ',
      useInput: '',
      required: 'Tipo IE',
    },
    vModel: '',
    class: 'col-xs-12 col-md-6',
  },
  {
    Field: 'attention_form_id',
    Type: 'select',
    label: 'Forma de Atención',
    dense: true,
    selectProps: {
      urlAPI: '/attention-forms/search',
      label: 'Forma de Atención',
      optionValue: 'id',
      optionLabel: 'name',
      useInput: '',
      required: 'Forma de Atención',
    },
    vModel: '',
    class: 'col-xs-12 col-md-6',
  },
  {
    Field: 'modular_code',
    Type: 'text',
    label: 'Código Modular',
    dense: true,
    maxlength: '20',
    rules: [(val) => (val && val.length > 0) || 'Ingrese el Código Modular'],
    vModel: '',
    class: 'col-xs-12 col-md-3',
  },
  {
    Field: 'name',
    Type: 'text',
    label: 'Nombre',
    dense: true,
    maxlength: '150',
    rules: [(val) => (val && val.length > 0) || 'Ingrese el Nombre'],
    vModel: '',
    class: 'col-xs-12 col-md-9',
  },
  {
    Field: 'address',
    Type: 'text',
    label: 'Dirección',
    dense: true,
    maxlength: '250',
    rules: [],
    vModel: '',
    class: 'col-xs-12',
  },
])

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
    name: 'address',
    label: 'Dirección',
    align: 'left',
    field: 'address',
  },

  {
    name: 'locality',
    label: 'Centro Poblado',
    align: 'left',
    field: (row) =>
      row.locality?.name +
        ' - ' +
        row.locality.district.name +
        ' - ' +
        row.locality.district.province.name || '-',
  },
  {
    name: 'management_type_id',
    label: 'Tipo de Gestión',
    align: 'left',
    field: (row) => (row.management_type ? row.management_type.name : '-'),
  },
  {
    name: 'type_ie',
    label: 'Tipo IE',
    align: 'left',
    field: (row) =>
      row.institution_characteristic
        ? row.institution_characteristic.name + ' - ' + row.institution_characteristic.type_i_e.name
        : '-',
  },
  {
    name: 'attention_form_id',
    label: 'Forma de Atención',
    align: 'left',
    field: (row) => (row.attention_form ? row.attention_form.name : '-'),
  },
  {
    name: 'actions',
    label: 'Acciones',
    align: 'center',
    field: 'actions',
  },
]
// funcion para manejar el evento del boton personalizado
const customEventActions = (event) => {
  // console.log('event custom', event.selectedRow[0])
  // console.log('event accessUser', event)
  switch (event.action) {
    case 'accessUser':
      rowData.value = event.selectedRow[0]
      getAccessUser()
      break
    case 'enrollStudents':
      rowData.value = event.selectedRow[0]
      dialogEnrollStudents.value = true
      break
    case 'progressTests':
      // rowData.value = event.selectedRow[0]
      // dialogResults.value = true
      break
    default:
      break
  }
}

const getAccessUser = () => {
  console.log('event accessUser', rowData.value)
  dialogAccessUser.value = true
}
</script>
