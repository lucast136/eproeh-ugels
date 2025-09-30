<template>
  <q-page
    :style="Dark.isActive ? 'border-left: solid 1px #4D515A;' : 'border-left: solid 1px #EEEEEE;'"
    :class="Dark.isActive ? 'bg-dark' : 'bg-grey-3'"
    class="q-scroll fit q-pt-xs"
  >
    <div>
      <ListAcademicYears />
    </div>
  </q-page>
</template>

<script setup>
import { Dark } from 'quasar'
import ListAcademicYears from 'src/components/academicYears/ListAcademicYears.vue'
</script>
