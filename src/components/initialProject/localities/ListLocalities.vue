<template>
  <div>
    <SingleTable
      ref="singleTableRef"
      :columns="columns"
      :title="'Centros Poblados de ' + props.titleAdd"
      row-key="id"
      :urlGet="'/districts/' + props.provinceId + '/localities/search'"
      :urlDel="'/districts/' + props.provinceId + '/localities'"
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
    :titleForm="'Centro Poblado - ' + props.titleAdd"
    :form-attributes="attrs"
    :urlAPI="appStore.urlApi + '/district/' + props.districtId + '/localities'"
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
  districtId: Number,
})

const singleFormRef = ref()
const singleTableRef = ref()
const recodrId = ref([{ id: 0 }])
const record = ref(null)

// funcion para agregar nueva region
const openNew = () => {
  if (props.districtId > 0) {
    singleFormRef.value.open()
  } else {
    $q.notify({
      color: 'negative',
      position: 'top-right',
      message: 'Debe Seleccionar una Provincia, para agregar',
      icon: 'warning',
    })
  }
}
// funcion para obtener el seleccionado
const getDataTable = (recordget) => {
  if (recordget) {
    record.value = recordget[0]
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
    Field: 'name',
    Type: 'text',
    label: 'Nombre *',
    maxlength: '150',
    dense: false,
    vModel: '',
    rules: [(val) => (val && val.length > 0) || 'Ingrese Ubigeo'],
    class: 'col-xs-12',
  },
])

const columns = [
  { name: 'name', label: 'Nombre', align: 'left', field: 'name' },
  { name: 'actions', label: 'Acciones', field: 'actions', align: 'center', sortable: false },
]
defineExpose({ getData })
</script>
