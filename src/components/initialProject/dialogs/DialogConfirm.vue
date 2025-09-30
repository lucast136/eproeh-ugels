<template>
  <q-dialog v-model="dialgoShow"    >
      <q-card ref="qCardRef"  @keydown="handleKey" tabindex="0" >
        <q-card-section class="row items-center q-pa-sm " :class="'bg-'+iconColor">
          <div class="text-white" style="font-size: 1.2em;">{{ props.title }}</div>
          <q-space />
          <q-btn icon="close" color="white" size="sm" flat round dense @click="emit('actionDialog',false)" v-close-popup />
        </q-card-section>
        <q-card-section class="row items-center">
          <q-avatar :icon="props.iconDialog" :color="props.iconColor" text-color="white" />
          <span class="q-ma-md" v-html="props.message" > </span>
        </q-card-section>
        <q-separator :color="iconColor" size="0.13rem"/>
        <q-card-actions  align="right">
          <q-btn   :label="'(esc) '+props.buttonCancelLabel" :color="props.buttonCancelColor" @click="emit('actionDialog',false)" v-close-popup />
          <q-btn  :label="'('+props.keyAcceptAction+') '+props.buttonAcceptLabel" :color="props.buttonAcceptColor" @click="aceptedAction()"/>
        </q-card-actions>
      </q-card>
    </q-dialog>
</template>
<script setup>
import { watch, ref } from 'vue'
const emit = defineEmits(['actionDialog'])
const qCardRef = ref(null)

const dialgoShow = ref(false)
const openDialog = () => {
  dialgoShow.value = true
}
const aceptedAction = () => {
  dialgoShow.value = false
  emit('actionDialog', true)
}
const handleKey = (event) => {
  if (event.key.toLowerCase() === props.keyAcceptAction.toLowerCase()) {
    aceptedAction()
  } else if (event.key === 'Escape') {
    emit('actionDialog', false)
  }
}

watch(dialgoShow, (val) => {
  if (val) {
    window.addEventListener('keydown', handleKey)
  } else {
    window.removeEventListener('keydown', handleKey)
  }
})

defineExpose({ openDialog })
const props = defineProps(
  {
    title: {
      type: String,
      default: 'DYLG-TITTLE'
    },
    message: {
      type: String,
      default: 'Your message here - LUCAS DE LA TORRE'
    },
    buttonCancelLabel: {
      type: String,
      default: 'Cancelar'
    },
    buttonCancelColor: {
      type: String,
      default: 'grey-6'
    },
    buttonAcceptLabel: {
      type: String,
      default: 'Aceptar'
    },
    keyAcceptAction: {
      type: String,
      default: 'a'
    },
    buttonAcceptColor: {
      type: String,
      default: 'red'
    },
    iconDialog: {
      type: String,
      default: 'error'
    },
    iconColor: {
      type: String,
      default: 'yellow'
    }

  }
)
</script>
