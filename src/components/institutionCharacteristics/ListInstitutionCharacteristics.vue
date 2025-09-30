<template>
  <div>
    <SingleTable
      ref="singleTable"
      :height="84"
      :columns="columns"
      title="Tipo de Instituciones"
      row-key="id"
      log-data=""
      url-get="/institution-characteristics/search"
      url-del="/institution-characteristics"
      :includes="[{ relation: 'typeIE' }]"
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
    titleForm="Característica de Institución"
    :form-attributes="attrs"
    urlAPI="/institution-characteristics"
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
    Field: 'type_i_e_id',
    Type: 'select',
    label: 'Nivel',
    dense: true,
    selectProps: {
      urlAPI: '/type-ies/search',
      label: 'Tipo IE',
      optionValue: 'id',
      optionLabel: 'name',
      charConcat: '',
      useInput: '',
      required: 'Seleccione un Tipo IE',
    },
    vModel: '',
    class: 'col-xs-12 col-md-6',
  },
  {
    Field: 'name',
    Type: 'text',
    label: 'Tipo',
    dense: true,
    maxlength: '100',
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
    name: 'type_ie',
    label: 'Nivel',
    align: 'left',
    field: (row) => row.type_i_e?.name || '-',
  },
  {
    name: 'name',
    label: 'Tipo',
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
