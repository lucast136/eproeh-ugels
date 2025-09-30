<template>
  <q-page
    :style="Dark.isActive ? 'border-left: solid 1px #4D515A;' : 'border-left: solid 1px #EEEEEE;'"
    :class="Dark.isActive ? 'bg-dark' : 'bg-grey-3'"
    class="q-scroll fit q-pt-xs"
  >
    <div>
      <q-splitter
        v-model="splitterModel"
        style="height: 79vh"
        before-class="scroll"
        after-class="scroll"
        :horizontal="isSmallScreen"
        class="rounded-borders shadow-1"
        :class="Dark.isActive ? 'bg-dark' : 'bg-grey-3'"
      >
        <template v-slot:before>
          <div class="q-pa-xs">
            <ListCategoryUsers @getCategoryRoles="gettingRolesUser($event)" />
          </div>
        </template>

        <template v-slot:separator>
          <q-avatar color="primary" text-color="white" size="30px" icon="drag_indicator" />
        </template>

        <template v-slot:after>
          <div class="q-pa-xs">
            <RolesUser ref="rolesUserRef" />
          </div>
        </template>
      </q-splitter>
    </div>
  </q-page>
</template>
<script setup>
import { ref } from 'vue'
import { useQuasar, Dark } from 'quasar'

import ListCategoryUsers from 'src/components/initialProject/categoryUsers/ListCategoryUsers.vue'
import RolesUser from 'src/components/initialProject/RolesUsers/RolesUser.vue'

const $q = useQuasar()

const splitterModel = ref(40)
const rolesUserRef = ref()

const gettingRolesUser = (categoryId) => {
  rolesUserRef.value.getDataRoles(categoryId)
}

// const insideSplitterModel = ref(50)
const isSmallScreen = $q.screen.lt.md // Detecta si la pantalla es menor a 960px (dispositivos pequeños)
// const moduleId = ref(0)
// const refListMains = ref(null)
// // funcion que envía la prop paara list main
// const setModuleId = (row) => {
//   moduleId.value = row.id
//   refListMains.value.getData(row.id)
// }
</script>
