<template>
  <q-card class="scroll" style="max-width: 240px">
    <q-list
      :dark="Dark.isActive"
      class="text-grey-6"
      style="position: fixed; width: 240px; z-index: 10"
    >
      <q-item
        clickable
        v-ripple
        to="/"
        class="q-ma-none"
        :class="Dark.isActive ? 'bg-dark' : 'bg-primary'"
      >
        <q-item-section avatar class="text-primary q-pa-xs">
          <q-avatar size="3em">
            <img src="~assets/logo ugel-hvca.png" alt="logo GRH" />
          </q-avatar>
        </q-item-section>
        <q-item-section class="text-white text-h6 text-shadow">{{
          appStore.prefijoApp
        }}</q-item-section>

        <q-separator color="white" vertical inset />
      </q-item>
    </q-list>
    <q-separator size="65px" />
    <q-tree
      :dark="Dark.isActive"
      :nodes="rowsTree"
      ref="treeMain"
      node-key="id"
      no-nodes-label="Loading..."
      dense
      v-model:expanded="expandedKeys"
      :style="{ height: 'calc(100vh - 155px)' }"
      style="overflow-y: auto; position: relative"
    >
      <template v-slot:default-header="prop">
        <q-item
          clickable
          class="q-ma-none fit"
          v-bind="{ to: prop.node.route !== '#' ? prop.node.route : undefined }"
          @click="onClickNode(prop.node.id)"
          :class="{
            'bg-secondary selectedItem text-white text-bold':
              linkActive === prop.node.id || route.path === prop.node.route,
            'shadow-12':
              !Dark.isActive && (linkActive === prop.node.id || route.path === prop.node.route),
            'bg-dark text-white':
              Dark.isActive && !(linkActive === prop.node.id || route.path === prop.node.route),
          }"
        >
          <q-avatar
            v-if="prop.node.icon"
            :class="{
              'bg-white  text-secondary  q-mr-sm q-ml-none':
                linkActive === prop.node.id || route.path === prop.node.route,
            }"
            :icon="prop.node.icon"
            size="xs"
          />
          <q-item-section
            :class="{
              'text-white text-shadow':
                linkActive === prop.node.id || route.path === prop.node.route,
            }"
            >{{ prop.node.name }}</q-item-section
          >
        </q-item>
      </template>
    </q-tree>
    <q-card class="q-pa-none">
      <q-card-section lass="q-pa-none">
        <q-item
          class="q-pa-none"
          clickable=""
          href="https://dylgsolutionssac.net.pe/"
          target="_blank"
        >
          <q-item-section class="q-pa-none" avatar="">
            <img
              alt="Quasar logo"
              src="~assets/Dylg-solutions-logo-original.svg"
              style="width: 50px; height: 50px"
            />
          </q-item-section>
          <q-item-section class="q-pa-none">
            <q-item-label class="text-subtitle2 text-deep-purple-10">Dylg Solutions</q-item-label>
            <q-item-label caption>Systems for Life</q-item-label>
          </q-item-section>
        </q-item>
      </q-card-section>
    </q-card>
  </q-card>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { Dark } from 'quasar'
import { useAppStore } from 'src/stores/useAppStore'
import { api } from 'boot/axios'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const appStore = useAppStore()
const route = useRoute()
const router = useRouter()

const mains = ref([])
const rowsTree = ref([])
const treeMain = ref()
const link = ref()
const linkActive = ref()
const expandedKeys = ref([])

const onClickNode = (idNode) => {
  link.value = treeMain.value.getNodeByKey(idNode)
  if (link.value.children.length === 0) {
    linkActive.value = link.value.id
  }
}

onMounted(async () => {
  getData(appStore.idModulo, appStore.dataUser.id)
  // // Primero, obtén el token CSRF
  // await api.get('/sanctum/csrf-cookie', {
  //   withCredentials: true,
  // })
})
// consiguiendo los datos requeridos para el ususario
const getData = async (idModule, idUser) => {
  try {
    //verificar si hay usuario
    if (idUser === null || idUser === undefined) {
      router.push('/login')
      return
    }
    const urlAPI = appStore.urlApi
    const response = await api.get(urlAPI + '/users/' + idUser + '/roles-by-module/' + idModule, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + appStore.tokenApp,
      },
    })
    console.log('menus obtenidos', response.data)
    rowsTree.value = transformToTree(response.data)
    mains.value = response.data
    // console.log(rowsTree.value)
    // const routePath=route.path
    // const routeParams=route.params
    // console.log('path',route.path)
    // console.log('params',route.params)
    // console.log('hash',route.hash) // "/usuarios/:id"
    // console.log('matched',route.matched) // "/usuarios/:id"
    // console.log('meta',route.meta) // "/usuarios/:id"
    if (route.path !== '/') {
      const mainId = findIdByRoute(route.path, mains.value)
      // console.log(route.path)
      if (mainId === null && route.path !== '/company-register') {
        // console.log(getBasePath(route.path))
        // router.push('/notaccess') // envia aqui si no tiene acceso
      } else {
        expandedKeys.value = getAncestorIds(rowsTree.value, mainId)
      }
    }
  } catch (error) {
    console.log(error.response)
    if (!error.response.data) {
      localStorage.removeItem(appStore.prefijoApp + '_fechaHoraSession')
      localStorage.removeItem(appStore.prefijoApp + '_token')
      localStorage.removeItem(appStore.prefijoApp + '_dataUser')
      localStorage.removeItem(appStore.prefijoApp + '_intents')
      localStorage.removeItem('company_current')
      localStorage.removeItem('data_companies')
      router.push('/login')
    }
    $q.notify({
      color: 'negative',
      position: 'top-right',
      message: error.response.data.message,
      icon: 'add_task',
    })

    // redirigiendo al login si no se encuentra logeado
    if (error.response.data.message === 'Unauthenticated.') {
      localStorage.removeItem(appStore.prefijoApp + '_fechaHoraSession')
      localStorage.removeItem(appStore.prefijoApp + '_token')
      localStorage.removeItem(appStore.prefijoApp + '_dataUser')
      localStorage.removeItem(appStore.prefijoApp + '_intents')
      localStorage.removeItem('company_current')
      localStorage.removeItem('data_companies')
      router.push('/login')
    }
  }
}

// transformado a un array para tree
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
function findIdByRoute(route, nodes) {
  const node = nodes.find((node) => node.route === route)
  return node ? node.id : null
}
const getAncestorIds = (items, targetId) => {
  const findAncestors = (items, targetId, path = []) => {
    for (const item of items) {
      if (item.id === targetId) {
        return path
      }
      if (item.children && item.children.length > 0) {
        const result = findAncestors(item.children, targetId, [...path, item.id])
        if (result.length > 0) {
          return result
        }
      }
    }
    return []
  }

  return findAncestors(items, targetId)
}
</script>
<style scoped>
.selectedItem {
  border-radius: 1.5em 0 0 1.5em;
  transition: 0.7s;
  /* background-color: #EEEEEE; */
}
</style>
