<template>
  <q-dialog v-model="dialogCategory" persistent >
      <q-card style="width: 600px; max-width: 90vw;"  >
        <q-card-section class="bg-secondary q-pa-sm">
          <div class="text-white text-bold" style="font-size: 1.2em;">Categoría</div>
        </q-card-section>

        <q-form @submit="saveRoles()">
          <q-card-section style="max-height: 60vh; " class="scroll">
              <q-list  class="row">

                  <q-item class="col-xs-6">
                  <q-item-section>
                    <div class="text-h6">Módulos</div>
                    <q-option-group
                      v-model="modulesId"
                      :options="modules"
                      option-value="id"
                      option-label="name"
                      color="primary"
                      @update:model-value="getDataRolesByCategory(categoryUserId,modulesId)"
                    />
                  </q-item-section>
                </q-item>
                  <q-item class="col-xs-6">
                  <q-item-section>
                    <div class="text-h6">Categoría</div>
                    <q-option-group
                      v-model="categoryUserId"
                      :options="categoryUsers"
                      option-value="id"
                      option-label="name"
                      color="primary"
                      @update:model-value="getDataRolesByCategory(categoryUserId,modulesId)"
                    />
                  </q-item-section>
                </q-item>

              </q-list>
          </q-card-section>

          <q-separator color="secondary" size="0.13rem" />

          <q-card-actions align="right">
            <q-btn icon="close" size="13px"  label="Cancelar" color="grey-7" v-close-popup />
            <q-btn icon="save"   size="13px" type="submit" label="Guardar" :loading="disabledSaveButtonCategory" :disable="disabledSaveButtonCategory"  color="positive"  />
          </q-card-actions>
        </q-form>
      </q-card>
    </q-dialog>
</template>
<script setup>
import { onMounted, ref } from 'vue'
import { useAppStore } from 'src/stores/useAppStore'
import { api } from 'boot/axios'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const appStore = useAppStore()

const dialogCategory = ref(false)
const categoryUserId = ref(null)
const modulesId = ref(0)
const categoryUsers = ref(0)
// const categoryUser = ref()
const modules = ref()
const disabledSaveButtonCategory = ref(false)
const rolesByCategory = ref()
const user = ref()

const openDialog = (data) => {
  dialogCategory.value = true
  user.value = data
}
// fucnion para antes de mostrar
onMounted(() => {
  getDataCategories()
  getDataModules()
})
// obteniendo categorías
const getDataCategories = async () => {
  try {
    const urlAPI = appStore.urlApi
    const response = await api.get(urlAPI + '/categoryuser', {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + appStore.tokenApp
      }
    })
    categoryUsers.value = response.data.data

    // console.log(response.data.data)
  } catch (error) {
    console.log(error.response)
  }
}
// obteniendo modulos
const getDataModules = async () => {
  try {
    const urlAPI = appStore.urlApi
    const response = await api.get(urlAPI + '/modules', {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + appStore.tokenApp
      }
    })
    modules.value = response.data.data

    // console.log(response.data.data)
  } catch (error) {
    console.log(error.response)
  }
}
// // obteniendo los accesos concedidos
// const getDataCategory = async (categoryId) => {
//   try {
//     if (categoryId === null) {
//       return
//     }
//     const urlAPI = appStore.urlApi

//     const response = await api.get(urlAPI + '/categoryuser/' + categoryId, {
//       headers: {
//         Accept: 'application/json',
//         'Content-Type': 'application/json',
//         Authorization: 'Bearer ' + appStore.tokenApp
//       }
//     })
//     categoryUser.value = response.data.data
//   } catch (error) {
//     console.log(error.response)
//   }
// }
// obteniendo los accesos concedidos de la categoría
const getDataRolesByCategory = async (idCategory, moduleId) => {
  try {
    if (moduleId <= 0 || idCategory <= 0) {
      return
    }

    const urlAPI = appStore.urlApi
    const response = await api.get(urlAPI + '/category-users/' + idCategory + '/roles-by-module/' + moduleId, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + appStore.tokenApp
      }
    })
    const roleData = response.data
    rolesByCategory.value = roleData.map(item => item.pivot.main_id)
    // console.log(rolesByCategory.value)
  } catch (error) {
    console.log(error.response)
  }
}
// guardando los accesos obtenidos por el
// funcion de guardar datos
const saveRoles = async () => {
  try {
    console.log(user.value)
    disabledSaveButtonCategory.value = true

    // obteniendo los tickeds correctos para ser enviados
    const resources = {
      resources: rolesByCategory.value
    }
    const urlAPI = appStore.urlApi
    const response = await api.patch(urlAPI + '/users/' + user.value.id + '/mains/sync', resources, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + appStore.tokenApp
      }
    })
    if (response.status === 200) {
      $q.notify({
        color: 'positive',
        position: 'top-right',
        message: 'Accesos Registrados Correctamente',
        icon: 'check'
      })
    }
    disabledSaveButtonCategory.value = false
  } catch (error) {
    console.log(error.response)
    disabledSaveButtonCategory.value = false
  }
}
defineExpose({ openDialog })
</script>
