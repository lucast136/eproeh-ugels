<template>
  <div>
    <SingleTable
      ref="singleTable"
      :columns="columns"
      title="Países"
      row-key="id"
      urlGet="/countries/search"
      urlDel="/countries"
      @onAdd="singleFormRef.open()"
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
    titleForm="Países"
    :form-attributes="attrs"
    :urlAPI="appStore.urlApi + '/countries'"
    @onSaved="singleTable.updateRecords($event)"
  />
</template>
<script setup>
import { ref } from 'vue'
import singleForm from 'src/components/initialProject/forms/singleForm.vue'
import SingleTable from 'src/components/initialProject/tables/SingleTableV2.vue'
import { useAppStore } from 'src/stores/useAppStore'
// import { api } from 'boot/axios'
// import { useQuasar } from 'quasar'

// const $q = useQuasar()
const appStore = useAppStore()
const emit = defineEmits(['onSelected'])

const singleFormRef = ref()
const singleTable = ref()
const recodrId = ref([{ id: 0 }])
const record = ref(null)
// funcion para obtener el seleccionado
const getDataTable = (recordget) => {
  // console.log(recordget)
  if (recordget) {
    record.value = recordget[0]
    emit('onSelected', record.value)
  } else {
    record.value = null
  }
}

// obteniendo todos los modulos para ser seleccionados

const attrs = ref([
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
    Field: 'iso2',
    Type: 'text',
    label: 'iso2 *',
    maxlength: '10',
    dense: true,
    vModel: '',
    rules: [(val) => (val && val.length > 0) || 'Ingrese iso2'],
    class: 'col-lg-6 col-md-6 col-sm-12 col-xs-12',
  },
  {
    Field: 'nationality',
    Type: 'text',
    label: 'Nacionalidad',
    maxlength: '100',
    dense: false,
    vModel: '',
    rules: [(val) => (val && val.length > 0) || 'Ingrese Nacionalidad'],
    class: 'col-xs-12',
  },
])

const columns = [
  { name: 'name', label: 'Nombres', align: 'left', field: 'name' },
  { name: 'nationality', label: 'Nacionalidad', align: 'left', field: 'nationality' },
  { name: 'iso2', label: 'iso2', align: 'left', field: 'iso2' },
  { name: 'actions', label: 'Acciones', field: 'actions', align: 'center', sortable: false },
]
</script>
