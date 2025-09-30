<template>
  <div>
    <SingleTable
      ref="singleTable"
      :columns="columns"
      title="Usuarios"
      row-key="id"
      urlGet="/users"
      :btn-search="false"
      :btn-add="false"
      @onEdit="
        // prettier-ignore
        recodrId = $event;
        refSingleForm.open($event[0])
      "
      @onSelectRow="getDataTable($event)"
    >
      <template #add-components>
        <q-btn
          color="teal-6"
          size="sm"
          text-color="white"
          icon="category"
          @click="openDialogCategory()"
          ><q-tooltip>Categoría</q-tooltip>
        </q-btn>
        <q-btn color="teal-4" size="sm" text-color="white" icon="image"
          ><q-tooltip>Imagen</q-tooltip>
        </q-btn>
        <q-btn
          color="teal-6"
          size="sm"
          text-color="white"
          icon="switch_access_shortcut_add"
          @click="openDialogAccessMains()"
          ><q-tooltip>Accesos</q-tooltip>
        </q-btn>
      </template>
    </SingleTable>
  </div>
  <singleForm
    ref="refSingleForm"
    titleForm="Usuarios"
    :form-attributes="attrs"
    :urlAPI="appStore.urlApi + '/users'"
    :id-value="recodrId[0].id"
    @onSaved="singleTable.updateRecords($event)"
  />
  <ModuleCategory ref="moduleCategoryRef" />
  <MainsAccess ref="mainsAccessRef" />
</template>
<script setup>
import { ref } from 'vue'
import singleForm from '../forms/singleForm.vue'
import SingleTable from '../tables/SingleTable.vue'
import ModuleCategory from './ModuleCategory.vue'
import MainsAccess from './MainsAccess.vue'
import { useAppStore } from 'src/stores/useAppStore'
// import { api } from 'boot/axios'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const appStore = useAppStore()

const refSingleForm = ref()
const singleTable = ref()
const recodrId = ref([{ id: 0 }])
const record = ref(null)
const moduleCategoryRef = ref(null)
const mainsAccessRef = ref(null)
// click en el boton categorias
const openDialogCategory = () => {
  if (record.value !== null) {
    moduleCategoryRef.value.openDialog(record.value)
  } else {
    $q.notify({
      color: 'negative',
      position: 'top-right',
      message: 'Seleccione un Registro para Asignar Categoría',
      icon: 'report_problem',
    })
  }
}
// click en el boton categorias
const openDialogAccessMains = () => {
  if (record.value !== null) {
    mainsAccessRef.value.openDialog(record.value.id)
  } else {
    $q.notify({
      color: 'negative',
      position: 'top-right',
      message: 'Seleccione un registro para Verificar sus Accesos',
      icon: 'warning',
    })
  }
}

// funcion para obtener el seleccionado
const getDataTable = (recordget) => {
  if (recordget.added) {
    record.value = recordget.rows[0]
  } else {
    record.value = null
  }
}

// obteniendo todos los modulos para ser seleccionados

const attrs = ref([
  {
    Field: 'DNI',
    Type: 'text',
    label: 'DNI *',
    maxlength: '8',
    dense: false,
    vModel: '',
    rules: [(val) => (val && val.length > 0) || 'Ingrese DNI'],
    class: 'col-lg-6 col-md-6 col-sm-12 col-xs-12',
  },
  {
    Field: 'name',
    Type: 'text',
    label: 'Nombres *',
    maxlength: '255',
    dense: false,
    vModel: '',
    rules: [(val) => (val && val.length > 0) || 'Ingrese Nombre'],
    class: 'col-lg-6 col-md-6 col-sm-12 col-xs-12',
  },
  {
    Field: 'last_name',
    Type: 'text',
    label: 'Apellidos *',
    maxlength: '255',
    dense: false,
    vModel: '',
    rules: [(val) => (val && val.length > 0) || 'Ingrese Apellidos'],
    class: 'col-lg-6 col-md-6 col-sm-12 col-xs-12',
  },
  {
    Field: 'email',
    Type: 'email',
    label: 'Email *',
    maxlength: '255',
    dense: false,
    vModel: '',
    rules: [
      (val) => (val && val.length > 0) || 'Ingrese Email',
      (val) => /.+@.+\..+/.test(val) || 'Ingrese un Email válido',
    ],
    class: 'col-lg-6 col-md-6 col-sm-12 col-xs-12',
  },
  {
    Field: 'address',
    Type: 'text',
    label: 'Dirección *',
    maxlength: '255',
    dense: false,
    vModel: '',
    rules: [(val) => (val && val.length > 0) || 'Ingrese Dirección'],
    class: 'col-lg-6 col-md-6 col-sm-12 col-xs-12',
  },
  {
    Field: 'city',
    Type: 'text',
    label: 'Ciudad *',
    maxlength: '255',
    dense: false,
    vModel: '',
    rules: [(val) => (val && val.length > 0) || 'Ingrese Ciudad'],
    class: 'col-lg-6 col-md-6 col-sm-12 col-xs-12',
  },
  {
    Field: 'postal_code',
    Type: 'number',
    label: 'Código Postal *',
    maxlength: '6',
    dense: false,
    vModel: '',
    rules: [(val) => (val && val.length > 0) || 'Ingrese Código Postal'],
    class: 'col-lg-6 col-md-6 col-sm-12 col-xs-12',
  },
  {
    Field: 'phone',
    Type: 'text',
    label: 'Teléfono *',
    maxlength: '15',
    dense: false,
    vModel: '',
    rules: [(val) => (val && val.length > 0) || 'Ingrese Teléfono'],
    class: 'col-lg-6 col-md-6 col-sm-12 col-xs-12',
  },
])

const columns = [
  { name: 'DNI', label: 'DNI', align: 'left', field: 'DNI' },
  { name: 'name', label: 'Nombres', align: 'left', field: 'name' },
  { name: 'last_name', label: 'Apellidos', align: 'left', field: 'last_name' },
  { name: 'email', label: 'Email', align: 'left', field: 'email' },
  { name: 'address', label: 'Dirección', align: 'left', field: 'address' },
  { name: 'city', label: 'Ciudad', align: 'left', field: 'city' },
  { name: 'postal_code', label: 'Post. Cod.', align: 'left', field: 'postal_code' },
  { name: 'phone', label: 'Tel.', align: 'left', field: 'phone' },
  { name: 'status', label: 'Estado', align: 'left', field: 'status' },
]
</script>
