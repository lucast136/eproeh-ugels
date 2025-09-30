<template>
  <q-page
    :style="Dark.isActive ? 'border-left: solid 1px #4D515A;' : 'border-left: solid 1px #EEEEEE;'"
    :class="Dark.isActive ? 'bg-dark' : 'bg-grey-3'"
    class="q-scroll fit q-pt-xs"
  >
    <div>
      <ListIEProgress />
    </div>
  </q-page>
</template>

<script setup>
import { Dark } from 'quasar'

import ListIEProgress from 'src/components/resultsHistory/ListIEProgress.vue'
</script>
