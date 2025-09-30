<template>
  <div>
    <SingleTable
      ref="singleTable"
      :columns="columns"
      title="Módulos"
      row-key="id"
      urlGet="/modules"
      :btn-search="false"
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
      @onSelectRow="emit('selectedData', $event)"
    />
  </div>
  <singleForm
    ref="refSingleForm"
    titleForm="Roles de Usuario"
    :form-attributes="attrs"
    :urlAPI="appStore.urlApi + '/modules'"
    :id-value="recodrId[0].id"
    @onSaved="singleTable.updateRecords($event)"
  />
</template>
<script setup>
import { ref } from 'vue'
import singleForm from '../forms/singleForm.vue'
import SingleTable from '../tables/SingleTable.vue'
import { useAppStore } from 'src/stores/useAppStore'
// import { useQuasar } from 'quasar'

// const $q = useQuasar()
const appStore = useAppStore()
const emit = defineEmits(['selectedData'])
const refSingleForm = ref()
const singleTable = ref()
const recodrId = ref([{ id: 0 }])

const attrs = ref([
  {
    Field: 'name',
    Type: 'text',
    label: 'Nombre *',
    maxlength: '45',
    dense: false,
    vModel: '',
    rules: [(val) => (val && val.length > 0) || 'Ingrese Nombre'],
    class: 'col-lg-6 col-md-6 col-sm-12 col-xs-12',
  },
  {
    Field: 'description',
    Type: 'text',
    label: 'Descripción',
    dense: true,
    maxlength: '145',
    rules: [],
    vModel: '',
    class: 'col-lg-6 col-md-6 col-sm-12 col-xs-12',
  },
])

const columns = [
  { name: 'name', label: 'NOMBRE', align: 'left', field: 'name' },
  { name: 'description', label: 'DESCRIPCIÓN', align: 'left', field: 'description' },
]
</script>
