<template>

    <q-dialog v-model="dialogAccess" persistent >
      <q-card style="width: 600px; max-width: 90vw;"  >
        <q-card-section class="bg-secondary q-pa-sm">
          <div class="text-white text-bold" style="font-size: 1.2em;">Accesos del usuario</div>
        </q-card-section>

        <q-form @submit="saveRoles()">
          <q-card-section style="max-height: 60vh; " class="scroll">
              <q-list  class="row">
                  <q-item class="col-xs-6">
                  <q-item-section>
                    <div class="text-h6">Módulos</div>
                    <q-option-group
                      v-model="moduleId"
                      :options="modules"
                      option-value="id"
                      option-label="name"
                      color="primary"
                      @update:model-value="getDataMains(moduleId);getDataRoles(userId)"
                    />
                  </q-item-section>
                </q-item>
                <q-item class="col-xs-6">
                  <q-item-section class="qma">
                    <div class="text-h6 q-ma-none q-pa-none">Accesos</div>
                    <q-tree class="col-12 col-sm-6"
                      :nodes="rowsTree"
                      ref="treeNodesMain"
                      node-key="id"
                      label-key="name"
                      tick-strategy="leaf"
                      v-model:ticked="ticked"
                    />
                  </q-item-section>
                </q-item>
              </q-list>
          </q-card-section>
          <q-separator color="secondary" size="0.13rem" />
          <q-card-actions align="right">
            <q-btn icon="save"   size="13px" type="submit" label="Guardar" :loading="disableSaveButton" :disable="disableSaveButton"  color="positive"  />
            <q-btn icon="close" size="13px"  label="Cerrar" color="grey-7" v-close-popup />
          </q-card-actions>
        </q-form>
      </q-card>
    </q-dialog>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { api } from 'boot/axios'
import { useAppStore } from 'src/stores/useAppStore'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const appStore = useAppStore()

const modules = ref([])
const mains = ref([])
const rolesAcces = ref([])
const rowsTree = ref([])
const treeNodesMain = ref([])
const ticked = ref([])
const moduleId = ref(0)
const userId = ref(0)
const disableSaveButton = ref(false)
const dialogAccess = ref(false)

// fucnion para antes de mostrar
onMounted(() => {
  getDataModules()
})

// funcion para abrir el formulario
const openDialog = (userData) => {
  moduleId.value = null
  ticked.value = null
  mains.value = null
  userId.value = userData
  dialogAccess.value = true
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
  } catch (error) {
    console.log(error.response)
  }
}
// obteniendo los menus
const getDataMains = async (idModule) => {
  try {
    const urlAPI = appStore.urlApi
    const response = await api.get(urlAPI + '/modules/' + idModule + '/mains', {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + appStore.tokenApp
      }
    })
    rowsTree.value = transformToTree(response.data.data)
    mains.value = response.data.data
    // console.log(mains.value)
  } catch (error) {
    console.log(error.response)
  }
}
// obteniendo los accesos concedidos
const getDataRoles = async (idUser) => {
  try {
    const urlAPI = appStore.urlApi
    const response = await api.get(urlAPI + '/users/' + idUser + '/roles-by-module/' + moduleId.value, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + appStore.tokenApp
      }
    })
    rolesAcces.value = response.data
    ticked.value = rolesAcces.value.map(item => item.pivot.main_id)
    // console.log(response.data)
    // console.log(mains.value)
  } catch (error) {
    console.log(error.response)
  }
}
// funcion de guardar datos
const saveRoles = async () => {
  try {
    disableSaveButton.value = true
    const resources = {
      resources: getFinalArray()
    }
    const urlAPI = appStore.urlApi
    const response = await api.patch(urlAPI + '/users/' + userId.value + '/mains/sync', resources, {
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
    disableSaveButton.value = false
  } catch (error) {
    console.log(error.response)
    disableSaveButton.value = false
  }
}
// obteniendo los nodos padre seleccionados
function getGroupedDependences () {
  const nodesChecked = treeNodesMain.value.getTickedNodes()
  const dependences = nodesChecked.map(item => item.dependence)
  return [...new Set(dependences)] // Usamos Set para eliminar duplicados
}
// funcion que buscara en el ticked para verificar sis existe duplicados
const getFinalArray = () => {
  const result = [...ticked.value] // Clonamos arrayToCheck para trabajar con él

  // Obtenemos las dependencias agrupadas
  const groupedDependences = getGroupedDependences()

  // Verificamos cada dependencia
  groupedDependences.forEach(dependence => {
    if (!result.includes(dependence)) {
      result.push(dependence) // Si el valor no está en el array, lo agregamos
    }
  })
  return result
}
// transformas a tree
const transformToTree = (items) => {
  const tree = []
  const lookup = {}

  items.forEach(item => {
    lookup[item.id] = {
      ...item, // Copia todos los datos del elemento original
      children: []
    }
  })

  items.forEach(item => {
    if (item.dependence === null) {
      tree.push(lookup[item.id])
    } else {
      lookup[item.dependence].children.push(lookup[item.id])
    }
  })
  return tree
}
defineExpose({ getDataRoles, openDialog })
</script>
