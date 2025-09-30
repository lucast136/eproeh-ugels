<template>
  <q-select
    filled
    v-model="record"
    :use-input="props.useInput"
    input-debounce="300"
    dense
    :options="records"
    :option-value="props.optionValue"
    :option-label="props.optionLabel"
    clearable
    records-selected-class="text-accent"
    stack-label
    :label="props.label"
    :rules="validationRules"
    @update:model-value="onSelectionChange"
    @filter="onFilter"
  >
    <template v-slot:option="scope">
      <q-item v-bind="scope.itemProps">
        <q-item-section avatar>
          <q-icon :name="scope.opt.icon" />
        </q-item-section>
        <q-item-section>
          <q-item-label>{{ scope.opt.name }}</q-item-label>
          <q-item-label caption>{{ scope.opt.description }}</q-item-label>
        </q-item-section>
      </q-item>
    </template>
  </q-select>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useAppStore } from 'src/stores/useAppStore'
import { api } from 'boot/axios'

const appStore = useAppStore()
const record = ref(null)
const records = ref([]) // Inicializamos con un array vacío

const emit = defineEmits(['onSelectionchanged'])

const props = defineProps({
  urlAPI: String,
  filterArray: {
    type: Object
  },
  searchPath: String,
  label: {
    type: String,
    default: 'select-control'
  },
  getAutoData: {
    type: Boolean,
    default: false
  },
  selectedValue: {
    type: Array
  },
  optionValue: {
    type: String,
    default: 'column-id'
  },
  optionLabel: {
    type: String,
    default: 'column-name'
  },
  required: {
    type: String,
    default: ''
  },
  useInput: {
    type: Boolean,
    default: true
  },
  pageSize: {
    type: Number,
    default: 50
  }
})
const filterArrayC = ref(props.filterArray)
// Añadir un nuevo filtro
filterArrayC.value.filters.push({
  field: props.optionLabel,
  operator: 'like',
  value: '%'
})
// Evento que lanza la llamada a la API
onMounted(async () => {
  records.value = await getDataFilter(filterArrayC.value)
})

// Función para el evento de cambio de selección
const onSelectionChange = () => {
  emit('onSelectionchanged', record.value)
}

const validationRules = computed(() => {
  if (props.required !== '') {
    return [
      val => !!val || `Por favor seleccione ${props.required}`
    ]
  }
  return []
})

// Evento para filtrar los datos según la entrada del usuario

const onFilter = async (val, update) => {
  filterArrayC.value.filters.pop() // quitamos la ultima opción para agregar otra
  filterArrayC.value.filters.push({
    field: props.optionLabel,
    operator: 'like',
    value: '%' + val + '%'
  })

  update(async () => {
    records.value = await getDataFilter(filterArrayC.value)
  })
}// 300 ms de debounce
// Función para obtener datos de filtrados
const getDataFilter = async (filters) => {
  try {
    const filterData = JSON.stringify(filters)
    const urlComplete = appStore.urlApi + props.urlAPI
    const response = await api.post(urlComplete, filterData, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + appStore.tokenApp
      }
    })
    return response.data.data
  } catch (error) {
    console.log(error.response)
    return []
  }
}

</script>
