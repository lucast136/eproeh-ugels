<template>
  <q-select
    :filled="props.filled"
    v-model="record"
    :use-input="props.useInput"
    input-debounce="300"
    :bg-color="props.bgColor"
    color="secondary"
    dense
    :multiple="props.multiple"
    :use-chips="props.useChips"
    :stack-label="props.stackLabel"
    :loading="loadingVal"
    :rounded="props.rounded"
    :outlined="props.outlined"
    :options="records"
    :option-value="props.optionValue"
    :option-label="props.optionLabel"
    :clearable="props.clearable"
    records-selected-class="text-accent"
    :label="props.label"
    :rules="validationRules"
    :disable="props.disabled"
    :display-value="getDisplayValue()"
    @update:model-value="onSelectionChange"
    @filter="onFilter"
  >
    <template v-if="btnAdd" v-slot:after>
      <q-btn icon="add_circle_outline" color="secondary" dense @click="emit('onAdd')"
        ><q-tooltip>Agregar {{ label }}</q-tooltip>
      </q-btn>
    </template>
    <template v-slot:option="scope">
      <q-item v-bind="scope.itemProps">
        <q-item-section>
          <q-item-label class="ellipsis" lines="1">
            {{
              props.optionsContent.length > 0
                ? getConcatValue(scope.opt, props.optionsContent)
                : scope.opt[props.optionLabel]
            }}
          </q-item-label>
        </q-item-section>
      </q-item>
    </template>
  </q-select>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAppStore } from 'src/stores/useAppStore'
import { api } from 'boot/axios'

const appStore = useAppStore()
const record = ref(null)
const records = ref([]) // Inicializamos con un array vacío
const loadingVal = ref(false)

const emit = defineEmits(['onSelectionchanged', 'onAdd'])

const props = defineProps({
  urlAPI: String,
  searchPath: String,
  filled: {
    type: Boolean,
    default: true,
  },
  includes: {
    type: Array,
    default: () => [],
  },
  label: {
    type: String,
    default: 'select-control',
  },
  getAutoData: {
    type: Boolean,
    default: false,
  },
  clearable: {
    type: Boolean,
    default: false,
  },
  optionValue: {
    type: String,
    default: 'column-id',
  },
  optionLabel: {
    type: String,
    default: 'column-name',
  },
  optionsContent: {
    type: Array,
    default: () => [],
  },
  required: {
    type: String,
    default: '',
  },
  useInput: {
    type: Boolean,
    default: true,
  },
  multiple: {
    type: Boolean,
    default: false,
  },
  useChips: {
    type: Boolean,
    default: false,
  },
  stackLabel: {
    type: Boolean,
    default: false,
  },
  rounded: {
    type: Boolean,
    default: false,
  },
  outlined: {
    type: Boolean,
    default: true,
  },
  bgColor: {
    type: String,
    default: 'none',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  pageSize: {
    type: Number,
    default: 50,
  },
  charConcat: {
    type: String,
    default: ' / ',
  },
  ulrEditAPI: {
    type: String,
    default: '',
  },
  editId: {
    default: null,
  },
  btnAdd: {
    type: Boolean,
    default: false,
  },
  filterBy: {
    //para hacer un filter
    type: Array,
    default: () => [],
  },
})

// Función para el evento de cambio de selección
const onSelectionChange = () => {
  emit('onSelectionchanged', record.value)
}

const validationRules = computed(() => {
  if (props.required !== '') {
    return [(val) => !!val || `Por favor seleccione ${props.required}`]
  }
  return []
})
// funcion para insertar un valor
const setSelectedValue = (option) => {
  // Verificar si el elemento ya existe
  const exists = records.value.some((item) => item.id === option.id)
  if (!exists) {
    records.value.push(option)
  }
  record.value = option
}
const clear = () => {
  record.value = null
}
// funcion para insertar un valor
const getSelectedValue = () => {
  return record.value
}
// Evento para filtrar los datos según la entrada del usuario

const onFilter = async (val, update) => {
  update(async () => {
    records.value = await getDataFilter(val)
  })
} // 300 ms de debounce

// Función para obtener datos de filtrados
const getDataFilter = async (searched) => {
  try {
    loadingVal.value = true
    const serachValue = {
      search: {
        value: searched,
      },
      ...(props.filterBy.length > 0 && { filters: props.filterBy }),
      ...(props.includes.length > 0 && { includes: props.includes }),
    }
    // verificar si se trata de edicion o nuevo

    const response = await api.post(props.urlAPI, serachValue, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + appStore.tokenApp,
      },
    })
    loadingVal.value = false
    // console.log(response)
    return response.data.data
  } catch (error) {
    loadingVal.value = false
    console.log(error.response)
    return []
  }
}
// concatenadores
const getConcatValue = (obj, pathObj) => {
  let concated = ''

  pathObj.forEach((path) => {
    let value = ''

    if (Array.isArray(path)) {
      // Primer valor dinámico del objeto, segundo fijo (string)
      const dynamicVal = path[0].split('.').reduce((acc, key) => {
        return acc && acc[key] !== undefined ? acc[key] : null
      }, obj)

      if (dynamicVal !== null) {
        value = `${dynamicVal} ${path[1]}` // Ej: 10 Unds
      }
    } else {
      value = path.split('.').reduce((acc, key) => {
        return acc && acc[key] !== undefined ? acc[key] : null
      }, obj)
    }

    if (value !== null && value !== '') {
      concated += value + props.charConcat
    }
  })

  return concated.slice(0, -props.charConcat.length)
}

// conseguir el display value
const getDisplayValue = () => {
  if (props.optionsContent.length > 0) {
    return getConcatValue(record.value, props.optionsContent)
  }
}
defineExpose({ setSelectedValue, getSelectedValue, clear })
</script>
