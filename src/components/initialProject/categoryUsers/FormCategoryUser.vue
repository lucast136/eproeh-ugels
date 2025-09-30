<template>

      <q-dialog v-if="accessComponent" v-model="dialog" persistent @hide="resetValues()">
      <q-card style="width: 600px; max-width: 90vw;" >
          <q-card-section class="bg-secondary q-pa-sm">
          <div class="text-white text-bold" style="font-size: 1.2em;">Categoría de Usuarios</div>
          </q-card-section>

          <q-form @submit="saveRecord">
          <q-card-section style="max-height: 50vh; " class="scroll">
              <q-list class="row">
                          <q-item class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
      <q-item-section >
          <q-input
          maxlength="45"
          v-model="name"

          label="name *"
          :rules="[ val => val && val.length > 0 || 'Ingrese un name']" />
      </q-item-section>
  </q-item>
  <q-item class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
      <q-item-section >
          <q-input
          maxlength="145"
          v-model="description"
          dense
          label="description *"
           />
      </q-item-section>
  </q-item>

          </q-list>
      </q-card-section>

      <q-separator color="secondary" size="0.13rem" />

      <q-card-actions align="right">
          <q-btn icon="close" size="13px"  label="Cancelar" color="grey-7" v-close-popup />
          <q-btn icon="save" :disable="disabledButtonSave"  size="13px" type="submit" label="Guardar" color="positive"  />
      </q-card-actions>
      </q-form>
  </q-card>
  </q-dialog>

</template>
<script setup>
import { ref } from 'vue'
import { api } from 'boot/axios'
import { useAppStore } from 'src/stores/useAppStore'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const appStore = useAppStore()
const emit = defineEmits(['onSaved'])
const accessComponent = ref(true)

const dialog = ref(false)
const disabledButtonSave = ref(false)

const id = ref(null)
const name = ref(null)
const description = ref(null)

const saveRecord = async () => {
  disabledButtonSave.value = true
  const dataToSave = { name: name.value, description: description.value }

  try {
    let urlAPI = null
    let response = null
    // verificando si exoste id
    if (id.value !== null) {
      urlAPI = appStore.urlApi + '/categoryuser/' + id.value
      response = await api.put(urlAPI, dataToSave, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp
        }
      })
    } else {
      urlAPI = appStore.urlApi + '/categoryuser'
      response = await api.post(urlAPI, dataToSave, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp
        }
      })
    }

    $q.notify({
      color: 'positive',
      position: 'top-right',
      message: 'CategoryUser Registrado Correctamente',
      icon: 'add_task'
    })
    emit('onSaved', response.data.data)
    resetValues()
    dialog.value = false
  } catch (error) {
    console.error(error)
    disabledButtonSave.value = false
    // $q.notify({
    //   color: 'negative',
    //   position: 'top-right',
    //   message: 'Error al registrar el usuario.',
    //   icon: 'report_problem'
    // })
  }
}

const setValues = (data) => {
  id.value = data.id
  name.value = data.name
  description.value = data.description
}

const resetValues = () => {
  id.value = null
  name.value = null
  description.value = null
  disabledButtonSave.value = false
}

const openDialog = (data = null) => {
  dialog.value = true
  if (data !== null) {
    setValues(data[0])
  }
}

defineExpose({ openDialog, setValues })
</script>
