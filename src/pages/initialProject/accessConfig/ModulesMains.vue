<template>
  <q-page
    :style="Dark.isActive ? 'border-left: solid 1px #4D515A;' : 'border-left: solid 1px #EEEEEE;'"
    :class="Dark.isActive ? 'bg-dark' : 'bg-grey-3'"
    class="q-scroll fit q-pt-xs"
  >
    <div class="bg-red">
      <q-splitter
        v-model="splitterModel"
        :dark="Dark.isActive"
        style="height: 79vh"
        :before-class="Dark.isActive ? 'scroll bg-dark' : 'scroll bg-white'"
        :after-class="Dark.isActive ? 'scroll bg-dark' : 'scroll bg-white'"
        :horizontal="isSmallScreen"
        class="bg-white rounded-borders shadow-1"
      >
        <template v-slot:before>
          <q-card>
            <ListModulesNew @selected-data="setModuleId($event.keys[0])" />
          </q-card>
        </template>

        <template v-slot:separator>
          <q-avatar color="primary" text-color="white" size="30px" icon="drag_indicator" />
        </template>

        <template v-slot:after>
          <q-card>
            <ListMains ref="refListMains" :module_id="moduleId" />
          </q-card>
        </template>
      </q-splitter>
    </div>
  </q-page>
</template>
<script setup>
import { ref } from 'vue'
import { useQuasar, Dark } from 'quasar'

import ListModulesNew from 'src/components/initialProject/modules/ListModulesNew.vue'
import ListMains from 'src/components/initialProject/mains/ListMains.vue'

const $q = useQuasar()

const splitterModel = ref(40)
// const insideSplitterModel = ref(50)
const isSmallScreen = $q.screen.lt.md // Detecta si la pantalla es menor a 960px (dispositivos pequeños)
const moduleId = ref(0)
const refListMains = ref(null)
// funcion que envía la prop paara list main
const setModuleId = (rowKey) => {
  moduleId.value = rowKey
  refListMains.value.getData(rowKey)
}
</script>
