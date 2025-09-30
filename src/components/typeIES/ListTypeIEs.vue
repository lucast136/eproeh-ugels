<template>
  <div>
    <SingleTable
      ref="singleTable"
      :height="84"
      :columns="columns"
      title="Niveles de Institución Educativa"
      row-key="id"
      url-get="/type-ies/search"
      url-del="/type-ies"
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
    titleForm="Norma de Puntuación"
    :form-attributes="attrs"
    urlAPI="/type-ies"
    :id-value="recodrId[0].id"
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

const attrs = ref([
  {
    Field: 'name',
    Type: 'text',
    label: 'Nombre',
    dense: true,
    maxlength: '150',
    rules: [(val) => (val && val.length > 0) || 'Ingrese su Nombre'],
    vModel: '',
    rows: 3,
    class: 'col-xs-12',
  },
  {
    Field: 'description',
    Type: 'text',
    label: 'Detalles',
    dense: true,
    maxlength: '255',
    rules: [],
    vModel: '',
    rows: 3,
    class: 'col-xs-12',
  },
])

const columns = [
  {
    name: 'name',
    label: 'Nombre',
    align: 'left',
    field: 'name',
  },
  {
    name: 'description',
    label: 'Detalles',
    align: 'left',
    field: 'description',
  },

  {
    name: 'actions',
    label: 'Acciones',
    align: 'center',
    field: 'actions',
  },
]
</script>
