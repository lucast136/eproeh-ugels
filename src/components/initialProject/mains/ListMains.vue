<template>
  <q-toolbar :class="Dark.isActive ? 'bg-dark' : ''">
    <q-icon name="menu" size="sm" />
    <q-toolbar-title :class="Dark.isActive ? 'text-white' : 'text-dark'" class="text-subtitle1">
      Menús
    </q-toolbar-title>
    <q-btn flat round dense icon="add_circle" class="q-mr-xs" @click="newMain()"
      ><q-tooltip> Agregar Menú</q-tooltip>
    </q-btn>
  </q-toolbar>
  <q-tree
    :nodes="rowsTree"
    ref="treeMain"
    :class="Dark.isActive ? 'bg-dark' : 'bg-white'"
    :text-color="Dark.isActive ? 'white' : 'black'"
    node-key="id"
    no-nodes-label="Seleccione un Módulo para mostrar"
  >
    <template v-slot:default-header="prop">
      <div class="row items-center">
        <q-icon :name="prop.node.icon || 'close'" size="28px" class="q-mr-sm"></q-icon>
        <div class="text-weight-bold">{{ prop.node.name }}</div>
      </div>
      <q-btn
        class="q-ml-md"
        :size="'xs'"
        color="positive"
        flat
        round
        icon="edit"
        @click="editRecord(prop.node.id)"
        ><q-tooltip>Editar</q-tooltip>
      </q-btn>
      <q-btn
        class="q-ml-sm"
        size="xs"
        color="negative"
        flat
        round
        icon="delete"
        @click="questionDelete(prop.node.id)"
        ><q-tooltip>Eliminar</q-tooltip>
      </q-btn>
    </template>
  </q-tree>
  <DialogConfirm
    ref="dialogConfirm"
    iconDialog="delete"
    icon-color="red-7"
    title="Eliminar Registro"
    :message="
      'Está punto de eliminar el siguiente registro: <strong>' +
      deleteValue +
      ' </strong> <br/> ¿Está seguro de Continuar? '
    "
    @actionDialog="deleteRecord($event)"
  />
  <FormMain ref="formMain" @onSaved="getData(props.module_id)" />
</template>
<script setup>
import { ref } from 'vue'
import { useAppStore } from 'src/stores/useAppStore'
import { api } from 'boot/axios'
import FormMain from './FormMain.vue'
import DialogConfirm from '../dialogs/DialogConfirm.vue'
import { Dark, useQuasar } from 'quasar'

const $q = useQuasar()

const props = defineProps({
  module_id: {
    type: Number,
    default: 0,
  },
})
const formMain = ref(null)
const dialogConfirm = ref(null)
const treeMain = ref(null)
const rowsTree = ref([])
const mains = ref([])
const main = ref()
const deleteValue = ref()
const appStore = useAppStore()
// Define el evento que este componente puede emitir
// const emit = defineEmits(['selectedRow'])

const newMain = () => {
  if (props.module_id <= 0) {
    $q.notify({
      color: 'negative',
      position: 'top-right',
      message: 'Debe Seleccionar un Módulo',
      icon: 'warning',
    })
  } else {
    formMain.value.openDialog(props.module_id)
  }
}

const getDataNode = (id) => {
  main.value = treeMain.value.getNodeByKey(id)
}
const editRecord = (id) => {
  if (id > 0) {
    getDataNode(id)
    formMain.value.openDialog(props.module_id)
    formMain.value.setValues(main.value)
  }
}
const getData = async (idModule) => {
  try {
    const urlAPI = appStore.urlApi
    const response = await api.get(urlAPI + '/modules/' + idModule + '/mains', {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + appStore.tokenApp,
      },
    })
    rowsTree.value = transformToTree(response.data.data)
    mains.value = response.data.data
    // console.log(mains.value)
  } catch (error) {
    console.log(error.response)
  }
}
// funciona para elimianr el registro
const deleteRecord = async (action) => {
  if (action) {
    try {
      await api.delete(
        appStore.urlApi + '/modules/' + props.module_id + '/mains/' + main.value.id,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + appStore.tokenApp,
          },
        },
      )
      getData(props.module_id)
      $q.notify({
        color: 'positive',
        position: 'top-right',
        message: 'Menú Elminiado Correctamente',
        icon: 'add_task',
      })
    } catch (error) {
      console.log(error.response)
    }
  }
}
// funcion para transformar en json tree
const questionDelete = (id) => {
  getDataNode(id)
  deleteValue.value = main.value.name
  dialogConfirm.value.openDialog()
}
const transformToTree = (items) => {
  const tree = []
  const lookup = {}

  items.forEach((item) => {
    lookup[item.id] = {
      ...item, // Copia todos los datos del elemento original
      children: [],
    }
  })

  items.forEach((item) => {
    if (item.dependence === null) {
      tree.push(lookup[item.id])
    } else {
      lookup[item.dependence].children.push(lookup[item.id])
    }
  })
  return tree
}
defineExpose({ getData })
</script>
