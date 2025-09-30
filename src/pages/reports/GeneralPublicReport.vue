<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated class="bg-white text-black text-shadow">
      <q-toolbar>
        <q-btn dense flat round icon="menu" @click="toggleLeftDrawer" />
        <q-toolbar-title class="flex items-center justify-center q-gutter-md">
          <img src="~assets/logo eprohe.svg" alt="Logo Eprohe" width="80px" />
          <div class="text-h6">UGEL - HUANCAVELICA || REPORTE DE EVALUACIONES PÚBLICAS</div>
        </q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-drawer show-if-above v-model="leftDrawerOpen" side="left" bordered>
      <filtersPublicReport @onGetData="handleGetData" />
    </q-drawer>

    <q-page-container>
      <q-card style="min-height: 90vh" class="q-pa-md">
        <q-tabs
          v-model="tab"
          dense
          class="text-grey"
          active-color="primary"
          indicator-color="primary"
          align="justify"
          narrow-indicator
        >
          <q-tab name="barchart" label="Barras" />
          <q-tab name="piechart" label="Circular" />
        </q-tabs>

        <q-separator />

        <q-tab-panels v-model="tab" animated>
          <q-tab-panel name="barchart">
            <div class="text-h6">Barras</div>
            <GeneralPublicReport :data-report="filteredData" />
          </q-tab-panel>

          <q-tab-panel name="piechart">
            <div class="text-h6">Circular</div>
            <GeneralPublicPieReport :data-report="filteredData" />
          </q-tab-panel>
        </q-tab-panels>
        <q-card-section style="bottom: 0; right: 10px; position: absolute" class="row">
          <q-item
            class="q-pa-none"
            clickable=""
            href="https://dylgsolutionssac.net.pe/"
            target="_blank"
          >
            <q-item-section class="q-pa-none" avatar="">
              <img
                alt="dylg solutions logo"
                src="~assets/Dylg-solutions-logo-original.svg"
                style="width: 50px; height: 50px"
              />
            </q-item-section>
            <q-item-section class="q-pa-none">
              <q-item-label caption>Powered by</q-item-label>
              <q-item-label class="text-subtitle2 text-deep-purple-10">Dylg Solutions</q-item-label>
            </q-item-section>
          </q-item>
        </q-card-section>
      </q-card>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import GeneralPublicReport from 'src/components/reports/GeneralPublicReport.vue'
import FiltersPublicReport from 'src/components/reports/filtersPublicReport.vue'
import GeneralPublicPieReport from 'src/components/reports/GeneralPublicPieReport.vue'

const leftDrawerOpen = ref(false)
const filteredData = ref([])
const tab = ref('barchart')
const handleGetData = (params) => {
  filteredData.value = params
}

const toggleLeftDrawer = () => {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>
