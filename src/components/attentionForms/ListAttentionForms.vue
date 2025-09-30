<template>
  <div>
    <SingleTable
      ref="singleTable"
      :height="84"
      :columns="columns"
      title="Formas de Atención"
      row-key="id"
      log-data=""
      url-get="/attention-forms/search"
      url-del="/attention-forms"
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
    />
  </div>
  <singleForm
    ref="refSingleForm"
    titleForm="Forma de Atención"
    :form-attributes="attrs"
    urlAPI="/attention-forms"
    :id-value="recodrId[0].id"
    @onSaved="singleTable.updateRecords($event)"
  />
</template>
<script setup>
import { ref } from 'vue'
import singleForm from 'src/components/initialProject/forms/singleForm.vue'
import SingleTable from 'src/components/initialProject/tables/SingleTableV2.vue'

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
    rules: [(val) => (val && val.length > 0) || 'Ingrese el Nombre'],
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
    class: 'col-xs-12 col-md-6',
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
