<template>
 <div v-if="accessComponent" class="q-pa-md q-gutter-sm">
  <q-dialog v-model="dialog" persistent @hide="resetValues()">
   <q-card style="width: 600px; max-width: 90vw;">
    <q-card-section class="bg-secondary q-pa-sm">
     <div class="text-white text-bold" style="font-size: 1.2em;">Rol de Usuario</div>
    </q-card-section>

    <q-form @submit="saveRecord">
     <q-card-section style="max-height: 50vh; " class="scroll">
      <q-list class="row">
       <q-item class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-item-section>
  <q-input maxlength="" v-model="mainsId" dense label="Menú *"
          :rules="[ val => val && val.length > 0 || 'Ingrese un Menú']" />
        </q-item-section>
       </q-item>
       <q-item class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-item-section>
         <q-input maxlength="" v-model="categoryUsersId" dense label="category_users_id *"
          :rules="[ val => val && val.length > 0 || 'Ingrese un category_users_id']" />
        </q-item-section>
       </q-item>
       <q-item class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-item-section>
         <q-input maxlength="1" v-model="access" dense label="access *"
          :rules="[ val => val && val.length > 0 || 'Ingrese un access']" />
        </q-item-section>
       </q-item>
       <q-item class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-item-section>
         <q-input maxlength="800" v-model="permissions" dense label="permissions *" />
        </q-item-section>
       </q-item>

      </q-list>
     </q-card-section>

     <q-separator color="secondary" size="0.13rem" />

     <q-card-actions align="right">
      <q-btn icon="close" size="13px" label="Cancelar" color="grey-7" v-close-popup />
      <q-btn icon="save" :disable="disabledButtonSave" size="13px" type="submit" label="Guardar"
       color="positive" />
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

import { useQuasar } from 'quasar'

const $q = useQuasar()
const appStore = useAppStore()
const emit = defineEmits(['onSaved'])

const accessComponent = ref(true)
const dialog = ref(false)
const disabledButtonSave = ref(false)

const id = ref(null)
const mainsId = ref(null)
const categoryUsersId = ref(null)
const access = ref(null)
const permissions = ref(null)

const saveRecord = async () => {
  disabledButtonSave.value = true
  const dataToSave = { id: id.value, mains_id: mainsId.value, category_users_id: categoryUsersId.value, access: access.value, permissions: permissions.value }

  try {
    let urlAPI = null
    let response = null
    // verificando si exoste id
    if (id.value !== null) {
      urlAPI = appStore.urlApi + '/UserRole/' + id.value
      response = await api.put(urlAPI, dataToSave, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp
        }
      })
    } else {
      urlAPI = appStore.urlApi + '/UserRole'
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
      message: 'UserRole Registrado Correctamente',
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
  mainsId.value = data.mains_id
  categoryUsersId.value = data.category_users_id
  access.value = data.access
  permissions.value = data.permissions
}

const resetValues = () => {
  id.value = null
  mainsId.value = null
  categoryUsersId.value = null
  access.value = null
  permissions.value = null
}

const openDialog = () => { dialog.value = true }

defineExpose({ openDialog, setValues })
</script>
