<template>
  <q-page class="q-scroll bg-grey-3 q-pl-md fit">
    <q-toolbar style="color: #170c6b">
      <q-btn flat round dense icon="settings_suggest" />
      <q-toolbar-title class="text-h6"> Usuarios </q-toolbar-title>
    </q-toolbar>
    <div>
      <ListUser />
    </div>
  </q-page>
</template>

<script setup>
import ListUser from 'src/components/initialProject/users/ListUser.vue'
</script>
