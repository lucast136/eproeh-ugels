<template>
  <div class="q-pa-sm">
    <q-table
      bordered
      :title="props.title"
      :style="{ height: props.height + 'vh' }"
      :rows="records"
      :grid="props.grid"
      :flat="props.flat"
      :columns="props.columns"
      :row-key="rowKey"
      wrap-cells
      virtual-scroll
      selection="single"
      v-model:selected="selectedRow"
      no-data-label="No se Encontraron Resultados"
      :loading="loadingData"
      :hide-bottom="!props.paginationShow"
      :rows-per-page-options="[50]"
      @update:selected="onSelectRow($event)"
      p
    >
      <template v-if="tableHeader" v-slot:top-right>
        <q-btn-group push>
          <slot name="add-components" />
          <!-- dsdsd -->
          <q-btn
            v-if="props.btnAdd"
            size="sm"
            icon="add_circle"
            color="green-5"
            @click="emit('onAdd')"
            ><q-tooltip>Agregar</q-tooltip></q-btn
          >
          <q-btn v-if="props.btnPrint" size="sm" icon="print" color="indigo-5" @click="printTable"
            ><q-tooltip>Imprimir</q-tooltip></q-btn
          >
          <q-btn
            v-if="props.btnRemove"
            size="sm"
            icon="file_download"
            color="indigo-4"
            @click="exportToExcel"
            ><q-tooltip>Exportar Excel</q-tooltip></q-btn
          >
          <q-btn v-if="props.btnSearch" size="sm" icon="search" color="indigo-5"
            ><q-tooltip>{{
              postValues.search.value !== '' ? 'Busq.:' + postValues.search.value : 'buscar'
            }}</q-tooltip>
            <q-popup-edit v-model="labelSearch" class="bg-secondary text-white" v-slot="scope">
              <q-input
                dark
                color="white"
                v-model="postValues.search.value"
                dense
                autofocus
                counter
                @keyup.enter="
                  //prettier-ignore
                  scope.set;
                  getDataFromAPI(appStore.urlApi + props.urlGet)
                "
              >
                <template v-slot:append>
                  <q-icon name="search" />
                </template>
              </q-input>
            </q-popup-edit>
            <q-badge v-if="postValues.search.value !== ''" color="orange" floating>...</q-badge>
          </q-btn>
          <!-- Botones dinámicos -->
          <q-btn
            v-for="(button, index) in customButtons"
            :key="index"
            :icon="button.icon"
            :color="button.color"
            :size="button.size"
            @click="emitCustomAction(button.event)"
          >
            <q-tooltip>{{ button.tooltip }}</q-tooltip>
          </q-btn>
        </q-btn-group>
      </template>
      <template v-if="props.paginationShow" v-slot:pagination="">
        <div class="q-pa-sm text-caption">
          {{ rowFrom + '-' + rowTo + ' de ' + totalRecords }} filas
        </div>
        <q-btn
          v-if="totalPages > 2"
          icon="first_page"
          color="grey-8"
          round
          dense
          flat
          :disable="currentPage === 1"
          @click="getDataFromAPI(firstPage)"
        />

        <q-btn
          icon="chevron_left"
          color="grey-8"
          round
          dense
          flat
          :disable="currentPage === 1"
          @click="getDataFromAPI(prevPage)"
        />
        <div class="text-bold text-grey-8">{{ currentPage + '/' + totalPages }}</div>
        <q-btn
          icon="chevron_right"
          color="grey-8"
          round
          dense
          flat
          :disable="currentPage === totalPages"
          @click="getDataFromAPI(nextPage)"
        />

        <q-btn
          v-if="totalPages > 2"
          icon="last_page"
          color="grey-8"
          round
          dense
          flat
          :disable="currentPage === totalPages"
          @click="getDataFromAPI(lastPage)"
        />
      </template>
      <!-- Slot para la columna de acciones -->
      <template v-if="actionsColumn" v-slot:body-cell-actions="props">
        <q-td :props="props">
          <div class="q-gutter-sm">
            <!-- Botón de editar -->
            <q-btn
              v-if="btnEdit"
              icon="edit"
              color="green-6"
              dense
              size="sm"
              @click="emit('onEdit', [props.row])"
              ><q-tooltip>Editar</q-tooltip>
            </q-btn>
            <!-- Botón de eliminar -->
            <q-btn
              v-if="btnRemove"
              icon="delete"
              color="negative"
              dense
              size="sm"
              @click="deleteRecordQestionRow([props.row])"
              ><q-tooltip>Eliminar</q-tooltip>
            </q-btn>
          </div>
        </q-td>
      </template>
    </q-table>
  </div>
  <DialogConfirm
    ref="dialogConfirm"
    iconDialog="delete"
    icon-color="red-7"
    title="Eliminar Registro"
    :message="
      'Está punto de eliminar el siguiente registro: <strong>' +
      dataDelete +
      ' </strong> <br/> ¿Está seguro de Continuar? '
    "
    @actionDialog="deleteRecord($event)"
  />
</template>
<script setup>
import { ref, onMounted } from 'vue'
import { api } from 'boot/axios'
import { useAppStore } from 'src/stores/useAppStore'
import DialogConfirm from '../dialogs/DialogConfirm.vue'
import ExcelJS from 'exceljs'
import { useQuasar, debounce } from 'quasar'

const $q = useQuasar()
const appStore = useAppStore()
const emit = defineEmits([
  'onSelectRow',
  'onAdd',
  'onEdit',
  'onDelete',
  'onFilter',
  'onFirstPage',
  'onLastPage',
  'onPrevPage',
  'onNextPage',
  'onCustomAction',
])

const records = ref([])

const selectedRow = ref()
const dataDelete = ref()
const rowFrom = ref(0)
const rowTo = ref(0)
const firstPage = ref('')
const lastPage = ref('')
const prevPage = ref('')
const nextPage = ref('')
const currentPage = ref(1)
const totalRecords = ref(0)
const totalPages = ref(0)
const dialogConfirm = ref(null)
const loadingData = ref(false)
const labelSearch = ref()
const postValues = ref({
  search: {
    value: '',
  },
})

const props = defineProps({
  title: String,
  urlGet: String,
  urlDel: String,
  columns: Object,
  height: {
    type: Number,
    default: 50,
  },
  customButtons: {
    type: Array,
    default: () => [],
  },
  actionsColumn: {
    type: Boolean,
    default: true,
  },
  rowKey: {
    type: String,
    default: 'id',
  },
  grid: {
    type: Boolean,
    default: false,
  },
  flat: {
    type: Boolean,
    default: false,
  },
  sorts: {
    type: Array,
    default: () => [],
  },
  filters: {
    type: Array,
    default: () => [],
  },
  includes: {
    type: Array,
    default: () => [],
  },
  aggregates: {
    type: Array,
    default: () => [],
  },
  scopes: {
    type: Array,
    default: () => [],
  },
  getDataDefault: {
    type: Boolean,
    default: true,
  },
  paginationShow: {
    type: Boolean,
    default: true,
  },
  tableHeader: {
    type: Boolean,
    default: true,
  },
  btnAdd: {
    type: Boolean,
    default: true,
  },
  btnEdit: {
    type: Boolean,
    default: true,
  },
  btnRemove: {
    type: Boolean,
    default: true,
  },
  btnPrint: {
    type: Boolean,
    default: true,
  },
  btnSearch: {
    type: Boolean,
    default: true,
  },
  deleteInfo: {
    type: String,
    default: 'name',
  },
  logData: {
    type: Boolean,
    default: false,
  },
})

onMounted(() => {
  if (props.getDataDefault) {
    loadingData.value = true
    getDataFromAPI(appStore.urlApi + props.urlGet)
  }
})

const clearData = () => {
  records.value = []
  selectedRow.value = []
}

const emitCustomAction = (eventName) => {
  if (Array.isArray(selectedRow.value) && selectedRow.value.length > 0) {
    emit('onCustomAction', { action: eventName, selectedRow: selectedRow.value })
  } else {
    $q.notify({
      color: 'negative',
      position: 'top-right',
      message: 'Ningún Elemento Seleccionado',
      icon: 'add_task',
    })
  }
}

const onSelectRow = (data) => {
  emit('onSelectRow', data)
}
const getDataFromAPI = debounce(async (urlAPI = props.urlGet) => {
  loadingData.value = true
  try {
    const searchValues = {}
    if (postValues.value.search.value !== '') {
      searchValues.search = { value: postValues.value.search.value }
    }
    if (props.sorts.length !== 0) {
      searchValues.sorts = props.sorts
    }
    if (props.filters.length !== 0) {
      searchValues.filters = props.filters
    }
    if (props.includes.length !== 0) {
      searchValues.includes = props.includes
    }
    if (props.aggregates.length !== 0) {
      searchValues.aggregates = props.aggregates
    }
    if (props.scopes.length !== 0) {
      searchValues.scopes = props.scopes
    }

    const response = await api.post(urlAPI, searchValues, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + appStore.tokenApp,
      },
    })
    if (props.logData) {
      console.log(response)
    }
    records.value = response.data.data
    // console.log(response.data)
    firstPage.value = response.data.links.first
    lastPage.value = response.data.links.last
    prevPage.value = response.data.links.prev
    nextPage.value = response.data.links.next
    currentPage.value = response.data.meta.current_page
    totalRecords.value = response.data.meta.total
    totalPages.value = response.data.meta.last_page
    loadingData.value = false
    rowFrom.value = response.data.meta.from
    rowTo.value = response.data.meta.to
  } catch (error) {
    // Manejo del error detallado
    console.log('error en: ' + props.title, error)
  } finally {
    loadingData.value = false
  }
}, 500)
// const deleteRecordQestion = () => {
//   if (typeof selectedRow.value !== 'undefined') {
//     dataDelete.value = selectedRow.value[0].name
//     dialogConfirm.value.openDialog()
//   }
// }
const deleteRecordQestionRow = (row) => {
  selectedRow.value = row
  const keyToDelete = props.deleteInfo // Accede a la prop deleteInfo
  dataDelete.value = row[0][keyToDelete]
  dialogConfirm.value.openDialog()
}
const deleteRecord = async (confirm) => {
  if (confirm) {
    // buscamos el index seleccionado
    const index = records.value.findIndex((row) => row.id === selectedRow.value[0].id)
    try {
      const urlAPI = appStore.urlApi

      await api.delete(urlAPI + props.urlDel + '/' + selectedRow.value[0].id, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp,
        },
      })
      records.value.splice(index, 1) // Elimina la fila
    } catch (error) {
      console.log(error.response)
    }
  }
}
const updateRecords = (searchItem) => {
  const index = records.value.findIndex((item) => item.id === searchItem.id)
  if (index !== -1) {
    records.value[index] = searchItem
    selectedRow.value = [searchItem]
  } else if (records.value.length < 50) {
    records.value.push(searchItem)
  }
}

// Función para imprimir
const printTable = () => {
  // Filtrar las columnas que no deben imprimirse
  const printableColumns = props.columns.filter((col) => col.name !== 'actions')

  // Crear el encabezado de la tabla con títulos personalizados
  const tableHeaders = printableColumns.map((col) => `<th>${col.label || col.name}</th>`).join('')

  // Crear las filas de la tabla, excluyendo las columnas no imprimibles
  const tableRows = records.value
    .map((row) => {
      return `<tr>${printableColumns.map((col) => `<td>${row[col.name] || ''}</td>`).join('')}</tr>`
    })
    .join('')

  const printContent = `
    <table>
      <thead>
        <tr>${tableHeaders}</tr>
      </thead>
      <tbody>
        ${tableRows}
      </tbody>
    </table>
  `

  const WinPrint = window.open('', '', 'width=900,height=650')

  WinPrint.document.write(`
    <html>
      <head>
        <title>${props.title}</title>
        <style>
          table { border-collapse: collapse; width: 100%; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          th { background-color: #f2f2f2; }
        </style>
      </head>
      <body>
        ${printContent}
      </body>
    </html>
  `)

  WinPrint.document.close()
  WinPrint.focus()
  WinPrint.print()
  WinPrint.close()
}
// funcion para exportar excel
// ExcelJS - Más moderna y con más características
const exportToExcel = async () => {
  const workbook = new ExcelJS.Workbook()
  const worksheet = workbook.addWorksheet(props.title || 'Sheet1')

  // Agregar encabezados con estilo
  const headers = props.columns
    .filter((col) => col.name !== 'actions')
    .map((col) => col.label || col.name)

  worksheet.addRow(headers)

  // Estilo para encabezados
  worksheet.getRow(1).font = { bold: true }
  worksheet.getRow(1).fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FFE0E0E0' },
  }

  // Agregar datos
  records.value.forEach((row) => {
    const rowData = props.columns
      .filter((col) => col.name !== 'actions')
      .map((col) => row[col.name] || '')
    worksheet.addRow(rowData)
  })

  // Auto-ajustar columnas
  worksheet.columns.forEach((column) => {
    column.width = Math.max(
      headers[column.number - 1].length + 5,
      ...records.value.map((row) => String(row[column.number - 1]).length + 5),
    )
  })

  // Generar el archivo
  const buffer = await workbook.xlsx.writeBuffer()
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  })
  const url = window.URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${props.title || 'Export'}.xlsx`
  a.click()
  window.URL.revokeObjectURL(url)
}
defineExpose({ updateRecords, getDataFromAPI, clearData })
</script>
