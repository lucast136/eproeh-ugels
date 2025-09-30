<template>
  <q-dialog
    class="q-pa-md q-gutter-sm"
    v-model="dialog"
    persistent
    @hide="hidden()"
    backdrop-filter="blur(4px)"
  >
    <q-card :style="`width: ${props.width}; max-width: ${props.maxWidth}`">
      <q-card-section class="bg-secondary q-pa-sm">
        <div class="text-white text-shadow" style="font-size: 1.2em">{{ titleForm }}</div>
      </q-card-section>
      <q-separator color="grey-4" size="0.1rem" v-if="Dark.isActive" />

      <q-form @submit="saveRecord">
        <q-card-section style="max-height: 60vh" class="scroll">
          <q-list class="row items-center">
            <template v-for="(attribute, index) in dataConstructor" :key="index">
              <q-item v-if="attribute.Type !== 'none'" :class="attribute.class">
                <q-item-section>
                  <template v-if="attribute.Type === 'select'">
                    <SingleSelect
                      :urlAPI="attribute.selectProps.urlAPI"
                      :label="attribute.selectProps.label"
                      :optionValue="attribute.selectProps.optionValue"
                      :optionLabel="attribute.selectProps.optionLabel"
                      :optionsContent="attribute.selectProps.optionsContent"
                      :use-input="attribute.selectProps.useInput"
                      :required="attribute.selectProps.required"
                      :selected-value="attribute.vModel ?? null"
                      :filter-by="attribute.selectProps.filterBy ?? []"
                      :includes="attribute.selectProps.includes ?? []"
                      :charConcat="attribute.selectProps.charConcat ?? ' - '"
                      :clearable="
                        attribute.selectProps.clearable !== undefined
                          ? attribute.selectProps.clearable
                          : false
                      "
                      @onSelectionchanged="
                        //prettier-ignore
                        attribute.selectProps.emitSelection !== undefined && attribute.selectProps.emitSelection ? selectionChanged($event) : null;
                        attribute.vModel = $event && $event.id !== undefined ? $event.id : null
                      "
                    />
                  </template>
                  <template v-else-if="attribute.Type === 'selectStatic'">
                    <q-select
                      v-model="attribute.vModelSelect"
                      :options="attribute.options"
                      :label="attribute.label"
                      :optionValue="attribute.optionValue"
                      :optionLabel="attribute.optionLabel"
                      :rules="attribute.rules.length ? attribute.rules : []"
                      @update:model-value="attribute.vModel = $event[attribute.optionValue]"
                    />
                  </template>
                  <template v-else-if="attribute.Type === 'toggle'">
                    <q-toggle
                      v-model="attribute.vModel"
                      :label="attribute.label"
                      :color="attribute.color"
                      :left-label="attribute.leftLabel"
                      :dense="attribute.dense"
                    />
                  </template>
                  <template v-else-if="attribute.Type === 'searchInput'">
                    <q-input
                      bottom-slots
                      :maxlength="attribute.maxlength"
                      v-model="attribute.vModel"
                      color="orange"
                      :type="attribute.Type"
                      :dense="attribute.dense"
                      :label="attribute.label"
                      :filled="attribute.filled ? true : false"
                      :rules="attribute.rules.length ? attribute.rules : []"
                    >
                      <template v-slot:after>
                        <q-btn
                          round
                          color="secondary"
                          icon="search"
                          @click="emit('onSearch', attribute.vModel)"
                        />
                      </template>
                    </q-input>
                  </template>
                  <template v-else-if="attribute.Type === 'img'">
                    <q-img :src="attribute.vModel" style="height: auto; max-width: 100px"></q-img>
                  </template>
                  <template v-else-if="attribute.Type === 'file'">
                    <q-uploader
                      :url="attribute.url"
                      :label="attribute.label"
                      :multiple="attribute.multiple"
                      :accept="attribute.accept"
                      @rejected="console.log($event)"
                    />
                  </template>
                  <template
                    v-if="
                      attribute.Type === 'text' ||
                      attribute.Type === 'date' ||
                      attribute.Type === 'email' ||
                      attribute.Type === 'number' ||
                      attribute.Type === 'textarea' ||
                      attribute.Type === 'datetime-local'
                    "
                  >
                    <q-input
                      :maxlength="attribute.maxlength"
                      v-model="attribute.vModel"
                      color="secondary"
                      :type="attribute.Type"
                      :autogrow="attribute.Type === 'textarea'"
                      :dense="attribute.dense"
                      :label="attribute.label"
                      :filled="attribute.filled ? true : false"
                      :rules="attribute.rules.length ? attribute.rules : []"
                    />
                  </template>
                </q-item-section>
              </q-item>
            </template>
          </q-list>
        </q-card-section>

        <q-separator color="secondary" size="0.13rem" />

        <q-card-actions align="right">
          <q-btn icon="close" size="13px" :label="props.cancelLabel" color="grey-7" v-close-popup />
          <q-btn
            icon="save"
            :disable="disabledButtonSave"
            size="13px"
            type="submit"
            :label="props.saveLabel"
            color="positive"
          />
        </q-card-actions>
        <q-inner-loading
          :showing="loading"
          :label="loadingText"
          label-class="text-primary"
          label-style="font-size: 1.1em"
        />
      </q-form>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { onMounted, watch, ref } from 'vue'
import { api } from 'boot/axios'
import { useAppStore } from 'src/stores/useAppStore'
import { Dark, useQuasar } from 'quasar'
import SingleSelect from 'src/components/initialProject/selects/SingleSelectV2.vue'

const $q = useQuasar()
const appStore = useAppStore()
const emit = defineEmits(['onSaved', 'onHidden', 'onSelectionchanged', 'onSearch'])

const dialog = ref(false)
const disabledButtonSave = ref(false)
const dataConstructor = ref({})
const dataRecord = ref({})
const idRecord = ref(0)
const loading = ref(false)
const loadingText = ref('Recuperando Datos...')

const props = defineProps({
  formAttributes: {
    type: Array,
  },
  saveLabel: {
    type: String,
    default: 'Guardar',
  },
  cancelLabel: {
    type: String,
    default: 'Cancelar',
  },
  urlAPI: String,
  titleForm: {
    type: String,
    default: 'Coloca aqui tu titulo',
  },
  idValue: {
    type: Number,
    default: 0,
  },
  width: {
    type: String,
    default: '600px',
  },
  maxWidth: {
    type: String,
    default: '90vw',
  },
  userIdDefault: {
    type: Boolean,
    default: true,
  },
})

// funcion para abrir
const open = (data = null) => {
  dialog.value = true
  if (data !== null) {
    updateValues(data)
    idRecord.value = data.id
  }
}
const hidden = () => {
  createData(true)
  updateValues(dataRecord.value)
  idRecord.value = 0
}
// funcion para activar o desactivar el loading
const loadingToogle = () => {
  loading.value = !loading.value
}
// funcion ara activar el loading
const loadingShow = (textLoading) => {
  loading.value = true
  loadingText.value = textLoading
}
// funcion ara activar el loading
const loadingHide = () => {
  loading.value = false
}
watch(
  () => props.formAttributes,
  (newVal) => {
    dataConstructor.value = newVal
    // console.log('dataconstrutor', dataConstructor.value)
  },
  { deep: true },
)
// funcion al motar
onMounted(() => {
  dataConstructor.value = props.formAttributes
})
const saveRecord = async () => {
  disabledButtonSave.value = true
  createData()
  try {
    loadingShow('Registrando Datos')
    let urlAPI = null
    let response = null
    // verificando si exoste id
    if (idRecord.value > 0) {
      urlAPI = props.urlAPI + '/' + idRecord.value
      response = await api.put(urlAPI, dataRecord.value, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp,
        },
      })
    } else {
      urlAPI = props.urlAPI
      response = await api.post(urlAPI, dataRecord.value, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp,
        },
      })
    }
    loadingHide()
    $q.notify({
      color: 'positive',
      position: 'top-right',
      message: 'Registro Guardado Correctamente',
      icon: 'add_task',
      actions: [
        {
          icon: 'close',
          color: 'white',
          size: 'sm',
          round: true,
          handler: () => {
            /* ... */
          },
        },
      ],
    })
    emit('onSaved', response.data.data)
    dialog.value = false
    disabledButtonSave.value = false
  } catch (error) {
    console.error(error)
    disabledButtonSave.value = false
    $q.notify({
      color: 'negative',
      multiLine: true,
      position: 'top-right',
      message: 'Error al registrar:' + props.titleForm + ' - ' + error.response.data.message,
      icon: 'report_problem',
    })
  } finally {
    loadingHide()
  }
}
const updateValues = (newValues) => {
  // Recorre cada atributo en dataConstructor
  dataConstructor.value.forEach((attribute) => {
    // Verifica si el Field del atributo está en el objeto newValues
    if (newValues[attribute.Field] !== undefined) {
      if (attribute.Type === 'toogle') {
        // Convertir 1 a true y cualquier otro valor a false
        attribute.vModel = newValues[attribute.Field] === 1
      } else if (attribute.Type === 'selectStatic') {
        attribute.vModel = newValues[attribute.Field]
        attribute.vModelSelect = newValues[attribute.Field]
      } else {
        // Actualiza el valor del vModel con el valor correspondiente en newValues
        attribute.vModel = newValues[attribute.Field]
      }
    }
  })
}
const createData = (clear = false) => {
  // console.log(dataConstructor.value)
  for (const attribute of dataConstructor.value) {
    if (!clear) {
      dataRecord.value[attribute.Field] = attribute.vModel
      // console.log('atributo creando a data record', dataRecord.value)
    } else {
      dataRecord.value[attribute.Field] = null
    }
  }
  // console.log('datos a enviar createdata', dataRecord.value)
  if (!clear) {
    if (props.userIdDefault) {
      dataRecord.value.user_id = appStore.dataUser.id
    }
  } else {
    if (props.userIdDefault) {
      dataRecord.value.user_id = null
    }
    idRecord.value = 0
  }
  // console.log(idRecord.value)
}

// emite este evento siempre que se llame desde afuera para realizar alguna acccion desde afuera
const selectionChanged = (data) => {
  emit('onSelectionchanged', data)
}

defineExpose({ open, updateValues, loadingToogle, loadingShow, loadingHide })
</script>
