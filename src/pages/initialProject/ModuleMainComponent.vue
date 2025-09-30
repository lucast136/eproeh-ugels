<template>

    <q-page class="q-scroll bg-grey-3 q-pl-md fit">
      <q-toolbar style="color: #170C6B;">
      <q-btn flat round dense icon="settings_suggest" />
      <q-toolbar-title class="text-h6" >
        Accesos
      </q-toolbar-title>

    </q-toolbar>
      <div >
        <q-splitter
          v-model="splitterModel"
          style="height: 79vh"
          before-class="scroll"
          after-class="scroll"
          :horizontal="isSmallScreen"
          class="bg-white rounded-borders shadow-1"
        >

          <template v-slot:before >
            <div class="q-pa-xs">
              <ListModules @selected-row="setModuleId($event)"/>
            </div>
          </template>

          <template v-slot:separator>
            <q-avatar color="primary" text-color="white" size="30px"  icon="drag_indicator" />
          </template>

          <template v-slot:after>
            <q-splitter
              v-model="insideSplitterModel"
              horizontal
              before-class="scroll"
              after-class="scroll"
            >

              <template v-slot:before>
                <div class="q-pa-xs">
                  <ListMains ref="refListMains" :module_id="moduleId"/>
                </div>
              </template>
              <template v-slot:separator>
                <q-avatar color="primary" text-color="white" size="30px" style="rotate: 90deg;" icon="drag_indicator" />
              </template>
              <template v-slot:after>
                <div class="q-pa-md">
                  <div class="text-h6 q-mb-md">After</div>
                  <div v-for="n in 20" :key="n" class="q-my-md">{{ n }}. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quis praesentium cumque magnam odio iure quidem, quod illum numquam possimus obcaecati commodi minima assumenda consectetur culpa fuga nulla ullam. In, libero.</div>
                </div>
              </template>

            </q-splitter>
          </template>
        </q-splitter>
      </div>
    </q-page>

</template>
<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'
import ListModules from 'src/components/modules/ListModules.vue'
import ListMains from 'src/components/mains/ListMains.vue'

const $q = useQuasar()

const splitterModel = ref(30)
const insideSplitterModel = ref(50)
const isSmallScreen = $q.screen.lt.md // Detecta si la pantalla es menor a 960px (dispositivos pequeños)
const moduleId = ref(0)
const refListMains = ref(null)
// funcion que envía la prop paara list main
const setModuleId = (row) => {
  moduleId.value = row.id
  refListMains.value.getData(row.id)
}
</script>
