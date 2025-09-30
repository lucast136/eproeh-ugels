<template>
  <div class="q-pa-md q-gutter-sm">
    <q-dialog v-model="dialog" persistent @hide="emptyValues()">
      <q-card style="width: 600px; max-width: 90vw">
        <q-card-section class="bg-secondary q-pa-sm">
          <div class="text-white text-bold" style="font-size: 1.2em">Menús de Acceso</div>
        </q-card-section>

        <q-form @submit="saveRecord">
          <q-card-section style="max-height: 50vh" class="scroll">
            <q-list class="row">
              <q-item class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                <q-item-section>
                  <SingleSelect
                    style="width: 100%"
                    :urlAPI="'/modules/' + modulesId + '/mains/search'"
                    label="Dependencia"
                    optionValue="id"
                    optionLabel="name"
                    @onSelectionchanged="getDependence"
                    :filterArray="filterCondition"
                  />
                </q-item-section>
              </q-item>
              <q-item class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                <q-item-section>
                  <q-input
                    maxlength="45"
                    v-model="name"
                    dense
                    label="Nombre *"
                    :rules="[(val) => (val && val.length > 0) || 'Ingrese un Nombre']"
                  />
                </q-item-section>
              </q-item>
              <q-item class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                <q-item-section>
                  <q-input
                    type="text"
                    maxlength="255"
                    v-model="route"
                    label="Ruta *"
                    :rules="[(val) => (val && val.length > 0) || 'Ingrese una Ruta']"
                  />
                </q-item-section>
              </q-item>
              <q-item class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                <q-item-section>
                  <q-input type="text" v-model="icon" dense label="Icono" />
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>

          <q-separator color="secondary" size="0.13rem" />

          <q-card-actions align="right">
            <q-btn icon="close" size="13px" label="Cancelar" color="grey-7" v-close-popup />
            <q-btn
              icon="save"
              :disable="disabledButtonSave"
              size="13px"
              type="submit"
              label="Guardar"
              color="positive"
            />
          </q-card-actions>
        </q-form>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { api } from 'boot/axios'
import { useAppStore } from 'src/stores/useAppStore'
import SingleSelect from '../selects/SingleSelect.vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const appStore = useAppStore()
const emit = defineEmits(['onSaved'])

const dialog = ref(false)
const disabledButtonSave = ref(false)
const filterCondition = ref(null)
// variables de vmodel para manejar los componentes
// const dependence=ref(null)
// const modules_id=ref(null)
const id = ref(null)
const name = ref(null)
const route = ref(null)
const icon = ref(null)
const dependence = ref(null)
const modulesId = ref(0)

// const maximizedToggle = ref(false)
// funcion que obtiene el id dependencia
const getDependence = (evt) => {
  if (evt !== null) {
    dependence.value = evt.id
  } else {
    dependence.value = null
  }
}
// funcion para guardar los datos
const saveRecord = async () => {
  disabledButtonSave.value = true
  const dataToSave = {
    dependence: dependence.value,
    module_id: modulesId.value,
    name: name.value,
    route: route.value,
    icon: icon.value,
  }

  try {
    let urlAPI = null
    let response = null
    // verificando si exoste id
    if (id.value !== null) {
      urlAPI = appStore.urlApi + '/modules/' + modulesId.value + '/mains/' + id.value
      response = await api.put(urlAPI, dataToSave, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp,
        },
      })
    } else {
      urlAPI = appStore.urlApi + '/modules/' + modulesId.value + '/mains'
      response = await api.post(urlAPI, dataToSave, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp,
        },
      })
    }

    $q.notify({
      color: 'positive',
      position: 'top-right',
      message: 'Menú Registrado Correctamente',
      icon: 'add_task',
    })
    emit('onSaved', response.data.data)
    emptyValues()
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
// funcion para establecer datos
const setValues = (data) => {
  id.value = data.id
  name.value = data.name
  route.value = data.route
  icon.value = data.icon
  dependence.value = data.dependence
  modulesId.value = data.module_id
}
const emptyValues = () => {
  id.value = null
  name.value = null
  route.value = null
  icon.value = null
  dependence.value = null
  modulesId.value = null
  disabledButtonSave.value = false
}
const openDialog = (moduleId) => {
  modulesId.value = moduleId
  console.log(modulesId.value)
  filterCondition.value = {
    filters: [],
  }
  dialog.value = true
}
defineExpose({ openDialog, setValues })
</script>
