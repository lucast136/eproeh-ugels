<template>
  <q-header
    :elevated="!Dark.isActive"
    :class="Dark.isActive ? 'bg-dark' : 'bg-primary'"
    class="q-pa-sm"
  >
    <q-toolbar class="q-pa-none">
      <q-btn color="white" flat @click="drawering" round dense icon="menu" />
      <q-toolbar-title class="text-white text-bold text-shadow">
        {{ appStore.nombreApp }} - ADMIN
      </q-toolbar-title>
      <q-item clickable="" to="/eproeh-resultados" target="_blank">
        <q-item-section avatar="">
          <q-icon name="bar_chart" size="32px" class="text-white" />
        </q-item-section>
        <q-item-section>
          <q-item-label> Resultados EPROEH </q-item-label>
        </q-item-section>
      </q-item>
      <q-btn-toggle
        v-model="darkMode"
        size="sm"
        toggle-color="orange-5"
        @update:modelValue="toggleDarkMode($event)"
        :options="[
          { value: false, icon: 'light_mode' },
          { value: true, icon: 'dark_mode' },
        ]"
      />

      <!-- <q-btn dense color="white" textColor="secondary" round icon="email" class="shadow-5 q-ml-md">
        <q-badge color="red" floating>4</q-badge>
      </q-btn> -->

      <!-- <q-btn dense color="white" textColor="secondary" round icon="business" class="shadow-5 q-ml-md">
            <q-badge color="red" floating>{{  companies}}</q-badge>
            <SelectCompany @onUpdated="companies=$event" />
          </q-btn> -->
      <q-btn
        dense
        color="white"
        textColor="secondary"
        round
        icon="account_circle"
        class="shadow-5 q-ml-md"
      >
        <UserSettingAdmin />
      </q-btn>
    </q-toolbar>
  </q-header>
</template>
<script setup>
import { ref } from 'vue'
import UserSettingAdmin from './UserSettingAdmin.vue'
import { Dark } from 'quasar'
import { useAppStore } from 'src/stores/useAppStore'

const appStore = useAppStore()
const darkMode = ref(Dark.isActive)
const props = defineProps({
  drawer: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits(['updateDrawer'])
const drawering = () => {
  emit('updateDrawer', !props.drawer)
}
const toggleDarkMode = (value) => {
  Dark.set(value)
}
</script>
