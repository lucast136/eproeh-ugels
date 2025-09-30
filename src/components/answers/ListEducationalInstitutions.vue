<template>
  <div>
    <SingleTableV2
      ref="singleTable"
      :height="74"
      :paginationShow="false"
      :btn-add="false"
      :btn-edit="false"
      :btn-remove="false"
      :btn-print="false"
      :columns="columns"
      title="Instituciones Educativas"
      row-key="id"
      log-data=""
      url-get="/my-educational-institutions/search"
      url-del="/my-educational-institutions"
      :filters="[
        { field: 'user_id', operator: '=', value: appStore.dataUser.id },
        { field: 'date_init', operator: '<=', value: dateTimeNow },
        { field: 'date_end', operator: '>=', value: dateTimeNow },
      ]"
      :includes="[
        { relation: 'educationalInstitution' },
        { relation: 'educationalInstitution.institutionCharacteristic' },
      ]"
      :custom-buttons="[
        {
          icon: 'local_library',
          color: 'accent',
          label: 'Matriculas',
          event: 'enrollStudents',
          tooltip: 'Verficar Matriculas',
          size: 'sm',
        },
      ]"
      @onCustomAction="customEventActions($event)"
      @onSelectRow="emit('onSelectRow', $event[0])"
    />
  </div>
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
        <ListEnrollmentStudents :inst-educ="rowData.educational_institution" />
      </q-card-section>
    </q-card>
  </q-dialog>
</template>
<script setup>
import { ref } from 'vue'
import { useAppStore } from 'src/stores/useAppStore'
import SingleTableV2 from '../initialProject/tables/SingleTableV2.vue'
import dayjs from 'dayjs'
import ListEnrollmentStudents from '../enrollments/ListEnrollmentStudents.vue'

const appStore = useAppStore()
const emit = defineEmits(['onSelectRow'])

const dateTimeNow = dayjs().format('YYYY-MM-DD')
const rowData = ref({})
const dialogEnrollStudents = ref(false)

const columns = [
  {
    name: 'modular_code',
    label: 'Cód. Mod.',
    align: 'left',
    field: (row) => row.educational_institution?.modular_code || '-',
  },
  {
    name: 'name',
    label: 'Nombre',
    align: 'left',
    field: (row) => row.educational_institution?.name || '-',
  },
]

// funcion para manejar el evento del boton personalizado
const customEventActions = (event) => {
  // console.log('event custom', event.selectedRow[0])
  console.log('event ', event)
  switch (event.action) {
    case 'enrollStudents':
      rowData.value = event.selectedRow[0]
      dialogEnrollStudents.value = true
      break
    default:
      break
  }
}
</script>
