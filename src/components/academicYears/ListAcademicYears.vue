<template>
  <div>
    <SingleTable
      ref="singleTable"
      :height="84"
      :columns="columns"
      title="Años Académicos"
      row-key="id"
      url-get="/academic-years/search"
      url-del="/academic-years"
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
    titleForm="Año Académico"
    :form-attributes="attrs"
    urlAPI="/academic-years"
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
    Field: 'year',
    Type: 'number',
    label: 'Año',
    dense: true,
    min: 1900,
    max: 2100,
    rules: [(val) => (val && val > 0) || 'Ingrese un Año válido'],
    vModel: '',
    class: 'col-xs-12 col-md-6',
  },
  {
    Field: 'description',
    Type: 'text',
    label: 'Descripción',
    dense: true,
    maxlength: '250',
    rules: [],
    vModel: '',
    rows: 3,
    class: 'col-xs-12',
  },
])

const columns = [
  {
    name: 'year',
    label: 'Año',
    align: 'center',
    field: 'year',
  },
  {
    name: 'description',
    label: 'Descripción',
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
