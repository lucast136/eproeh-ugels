<template>
  <div>
    <SingleTable
      ref="singleTableRef"
      :columns="columns"
      :title="'Provincias de ' + props.titleAdd"
      row-key="id"
      :urlGet="'/region/' + props.regionId + '/provinces/search'"
      :urlDel="'/region/' + props.regionId + '/provinces'"
      :get-data-default="false"
      @onAdd="openNew()"
      @onEdit="
        //prettier-ignore
        recodrId = $event;
        singleFormRef.open($event[0])
      "
      @onSelectRow="getDataTable($event)"
    >
    </SingleTable>
  </div>
  <singleForm
    ref="singleFormRef"
    :titleForm="'Provincias - ' + props.titleAdd"
    :form-attributes="attrs"
    :urlAPI="appStore.urlApi + '/region/' + props.regionId + '/provinces'"
    @onSaved="singleTableRef.updateRecords($event)"
  />
</template>
<script setup>
import { ref } from 'vue'
import singleForm from 'src/components/initialProject/forms/singleForm.vue'
import SingleTable from 'src/components/initialProject/tables/SingleTableV2.vue'
import { useAppStore } from 'src/stores/useAppStore'
// import { api } from 'boot/axios'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const appStore = useAppStore()
const emit = defineEmits(['onSelected'])
const props = defineProps({
  titleAdd: String,
  regionId: Number,
})

const singleFormRef = ref()
const singleTableRef = ref()
const recodrId = ref([{ id: 0 }])
const record = ref(null)

// funcion para agregar nueva region
const openNew = () => {
  if (props.regionId > 0) {
    singleFormRef.value.open()
  } else {
    $q.notify({
      color: 'negative',
      position: 'top-right',
      message: 'Debe Seleccionar una Región, para agregar',
      icon: 'warning',
    })
  }
}
// funcion para obtener el seleccionado
const getDataTable = (recordget) => {
  if (recordget) {
    record.value = recordget[0]
    // console.log(record.value)
    emit('onSelected', record.value)
  } else {
    record.value = null
  }
}
// funcion para obtener los registros
const getData = (urlGet) => {
  singleTableRef.value.getDataFromAPI(appStore.urlApi + urlGet)
}
// obteniendo todos los modulos para ser seleccionados

const attrs = ref([
  {
    Field: 'cod_ubigeo',
    Type: 'text',
    label: 'Ubigeo *',
    maxlength: '10',
    dense: false,
    vModel: '',
    rules: [(val) => (val && val.length > 0) || 'Ingrese Ubigeo'],
    class: 'col-lg-6 col-md-6 col-sm-12 col-xs-12',
  },
  {
    Field: 'name',
    Type: 'text',
    label: 'Nombre *',
    maxlength: '80',
    dense: false,
    vModel: '',
    rules: [(val) => (val && val.length > 0) || 'Ingrese Nombre'],
    class: 'col-lg-6 col-md-6 col-sm-12 col-xs-12',
  },
  {
    Field: 'capital',
    Type: 'text',
    label: 'Capital',
    maxlength: '80',
    dense: false,
    vModel: '',
    rules: [],
    class: 'col-lg-6 col-md-6 col-sm-12 col-xs-12',
  },
  {
    Field: 'latitud',
    Type: 'number',
    label: 'Latitud',
    maxlength: '20',
    dense: false,
    vModel: 0,
    rules: [],
    class: 'col-lg-6 col-md-6 col-sm-12 col-xs-12',
  },
  {
    Field: 'longitud',
    Type: 'number',
    label: 'Longitud',
    maxlength: '20',
    dense: false,
    vModel: '',
    rules: [],
    class: 'col-lg-6 col-md-6 col-sm-12 col-xs-12',
  },

  {
    Field: 'poligonal',
    Type: 'textarea',
    filled: true,
    label: 'Poligonal',
    maxlength: '8000',
    dense: false,
    vModel: '',
    rules: [],
    class: 'col-xs-12',
  },
])

const columns = [
  { name: 'cod_ubigeo', label: 'Ubigeo', align: 'left', field: 'cod_ubigeo' },
  { name: 'name', label: 'Nombre', align: 'left', field: 'name' },
  { name: 'actions', label: 'Acciones', field: 'actions', align: 'center', sortable: false },
]
defineExpose({ getData })
</script>
