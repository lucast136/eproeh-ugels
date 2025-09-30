<template>
  <router-view />
</template>

<script setup>
import { useAppStore } from 'src/stores/useAppStore'
const storeApp = useAppStore()
storeApp.initializeStore()
defineOptions({
  name: 'App',
})
</script>
