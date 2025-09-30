<template>
  <div class="q-pa-xs bg-grey-3">
    <q-layout
      view="lHh lpR lFf"
      container
      :style="{ height: 'calc(100vh - 8px)' }"
      class="shadow-2 rounded-borders"
    >
      <HeaderAdmin ref="headerAdmin" :drawer="drawer" @updateDrawer="drawer = $event" />

      <q-drawer v-model="drawer" show-if-above :width="240" :breakpoint="600" :class="drawerClass">
        <q-scroll-area
          class="shadow-1 bg-white"
          style="height: calc(100%); border-right: 2px; border-top: 2px"
        >
          <MainApllication />
        </q-scroll-area>
      </q-drawer>
      <q-page-container>
        <router-view />
      </q-page-container>
    </q-layout>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'
import MainApllication from 'src/components/initialProject/MainApllication.vue'
import HeaderAdmin from 'src/components/initialProject/HeaderAdmin.vue'
const drawer = ref(false)
const headerAdmin = ref(null)

const $q = useQuasar()
const drawerClass = computed(() => {
  return $q.screen.width <= 600 ? 'bg-primary q-pt-none ' : 'bg-grey-3'
})
</script>
