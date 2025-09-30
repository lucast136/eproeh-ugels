<template>
  <q-table
    flat
    bordered
    class="my-sticky-header-table"
    :title="props.title"
    :rows="records"
    :columns="props.columns"
    :row-key="rowKey"
    :filter="filterData"
    virtual-scroll
    selection="single"
    v-model:selected="selectedRow"
    no-data-label="No se Encontraron Resultados"
    :loading="loadingData"
    :rows-per-page-options="[50]"
    @selection="onSelectRow($event)"
  >
    <template v-slot:top-right>
      <q-btn-group push>
        <slot name="add-components" />
        <!-- dsdsd -->
        <q-btn
          v-if="props.btnAdd"
          size="sm"
          icon="add_circle"
          color="indigo-4"
          @click="emit('onAdd')"
          ><q-tooltip>Agregar</q-tooltip></q-btn
        >
        <q-btn
          v-if="props.btnEdit"
          size="sm"
          icon="edit"
          color="indigo-5"
          @click="emit('onEdit', selectedRow)"
          ><q-tooltip>Editar</q-tooltip></q-btn
        >
        <q-btn
          v-if="props.btnRemove"
          size="sm"
          icon="delete"
          color="indigo-4"
          @click="deleteRecordQestion"
          ><q-tooltip>Eliminar</q-tooltip></q-btn
        >
        <q-btn
          v-if="props.btnSearch"
          size="sm"
          icon="search"
          color="indigo-5"
          @click="emit('onSearch')"
          ><q-tooltip>Buscar</q-tooltip>
          <!-- <q-popup-edit v-model="label" class="bg-secondary text-white" v-slot="scope">
                <q-input dark color="white" v-model="scope.value" dense autofocus counter @keyup.enter="scope.set">
                  <template v-slot:append>
                    <q-icon name="search" />
                  </template>
                </q-input>
              </q-popup-edit> -->
        </q-btn>
      </q-btn-group>
    </template>
    <template v-slot:pagination="">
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
  </q-table>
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
import DialogConfirm from 'src/components/initialProject/dialogs/DialogConfirm.vue'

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
])

const records = ref([])
const filterData = ref('')
const selectedRow = ref()
const dataDelete = ref()
const firstPage = ref('')
const lastPage = ref('')
const prevPage = ref('')
const nextPage = ref('')
const currentPage = ref(1)
const totalRecords = ref(0)
const totalPages = ref(0)
const dialogConfirm = ref(null)
const loadingData = ref(false)

const props = defineProps({
  title: String,
  urlGet: String,
  columns: Object,
  rowKey: {
    type: String,
    default: 'id',
  },
  filter: {
    type: Boolean,
    default: true,
  },
  getDataDefault: {
    type: Boolean,
    default: true,
  },
  paginationOption: Object,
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
  btnSearch: {
    type: Boolean,
    default: true,
  },
})

onMounted(() => {
  console.log(appStore.tokenApp)
  if (props.getDataDefault) {
    loadingData.value = true
    getDataFromAPI(appStore.urlApi + props.urlGet)
  }
})
const onSelectRow = (data) => {
  emit('onSelectRow', data)
}
const getDataFromAPI = async (urlAPI) => {
  loadingData.value = true
  try {
    const response = await api.get(urlAPI, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + appStore.tokenApp,
      },
    })
    records.value = response.data.data

    firstPage.value = response.data.links.first
    lastPage.value = response.data.links.last
    prevPage.value = response.data.links.prev
    nextPage.value = response.data.links.next
    currentPage.value = response.data.meta.current_page
    totalRecords.value = response.data.meta.total
    totalPages.value = response.data.meta.last_page
    loadingData.value = false
  } catch (error) {
    console.log(error)
  } finally {
    loadingData.value = false
  }
}
const deleteRecordQestion = () => {
  if (typeof selectedRow.value !== 'undefined') {
    dataDelete.value = selectedRow.value[0].name
    dialogConfirm.value.openDialog()
  }
}
const deleteRecord = async (confirm) => {
  if (confirm) {
    // buscamos el index seleccionado
    const index = records.value.findIndex((row) => row.id === selectedRow.value[0].id)
    try {
      const urlAPI = appStore.urlApi

      await api.delete(urlAPI + props.urlGet + '/' + selectedRow.value[0].id, {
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
defineExpose({ updateRecords, getDataFromAPI })
</script>
