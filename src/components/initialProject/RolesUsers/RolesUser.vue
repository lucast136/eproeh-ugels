<template>
  <div>
    <q-toolbar style="background-color: #EF9A9A;">
    <q-btn flat round dense icon="check_box" />
    <q-toolbar-title class="text-h6" >
      Accesos de Administrador
    </q-toolbar-title>
    <SingleSelect style="width: 200px;"
                    urlAPI="/modules/search"
                    label="Módulo"
                    optionValue="id"
                    optionLabel="name"
                    :use-input="false"
                    :filterArray="{
                        filters: [

                        ]
                      }"
                      @on-selectionchanged="getDataMains($event.id)"
                    />
  </q-toolbar>
  </div>
  <div class="q-pa-md row q-col-gutter-sm">
    <q-tree class="col-12 col-sm-6"
      :nodes="rowsTree"
      ref="treeNodesMain"
      node-key="id"
      label-key="name"
      tick-strategy="leaf"
      v-model:ticked="ticked"  style="height: 58vh;"
    />
    <div class="col-12 col-sm-6 q-gutter-sm">

      <div class="text-h6">Opciones</div>
      <div>
      <q-btn label="Guardar" icon="save" style="width: 100%;" @click="saveRoles()" :loading="disableSaveButton" color="positive" :disable="disableSaveButton"/>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import SingleSelect from '../selects/SingleSelect.vue'
import { api } from 'boot/axios'
import { useAppStore } from 'src/stores/useAppStore'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const appStore = useAppStore()

const mains = ref([])
const rolesAcces = ref([])
const rowsTree = ref([])
const treeNodesMain = ref([])
const ticked = ref([])
const moduleId = ref(0)
const categoryId = ref(0)
const disableSaveButton = ref(false)

// obteniendo los menus
const getDataMains = async (idModule) => {
  try {
    moduleId.value = idModule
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
const getDataRoles = async (idCategory) => {
  try {
    if (moduleId.value === 0) {
      $q.notify({
        color: 'negative',
        position: 'top-right',
        message: 'Por favor Seleccione un Módulo',
        icon: 'warning'
      })
    }
    categoryId.value = idCategory
    const urlAPI = appStore.urlApi
    const response = await api.get(urlAPI + '/category-users/' + idCategory + '/roles-by-module/' + moduleId.value, {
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
    if (moduleId.value === 0) {
      $q.notify({
        color: 'negative',
        position: 'top-right',
        message: 'Por favor Seleccione un Módulo',
        icon: 'warning'
      })
    }
    // obteniendo los tickeds correctos para ser enviados
    const resources = {
      resources: getFinalArray()
    }
    const urlAPI = appStore.urlApi
    const response = await api.patch(urlAPI + '/categoryusers/' + categoryId.value + '/mains/sync', resources, {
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
defineExpose({ getDataRoles })
</script>
