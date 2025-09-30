<template>
  <q-layout>
    <q-page-container>
      <q-page class="flex bg-image flex-center">
        <q-card
          class="animated backInRight"
          style="border-radius: 10px"
          v-bind:style="$q.screen.lt.sm ? { width: '80%' } : { width: '30%' }"
        >
          <q-card-section>
            <q-avatar
              size="103px"
              :class="Dark.isActive ? 'bg-red-5' : 'bg-white'"
              class="absolute-center shadow-10"
            >
              <img :src="appStore.logoSrc" />
            </q-avatar>
          </q-card-section>
          <q-card-section>
            <div class="text-center q-pt-lg">
              <div class="col text-h6 ellipsis">Recupera tu Clave</div>
            </div>
          </q-card-section>
          <q-card-section>
            <q-form class="q-gutter-md">
              <q-input
                type="email"
                filled
                v-model="username"
                label="Correo Electrónico"
                lazy-rules
              />
              <div class="row text-dark rounded-borders">
                <div class="col">
                  <div class="row q-col-gutter-lg">
                    <div class="col-6">
                      <q-btn
                        icon="send"
                        rounded
                        class="full-width"
                        color="cyan"
                        label="Recuperar"
                      />
                    </div>
                    <div class="col-6">
                      <q-btn
                        color="white"
                        outline
                        rounded
                        icon="login"
                        text-color="purple"
                        class="full-width"
                        label="Iniciar Sesión"
                        to="/login"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </q-form>
          </q-card-section>
        </q-card>
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { useAppStore } from 'src/stores/useAppStore'
import { Dark } from 'quasar'

const appStore = useAppStore()
// import { ref } from 'vue'
// const remenber = ref(false)
</script>

<style scoped>
.bg-image {
  background-image: linear-gradient(120deg, #080e1a 0%, #6259ca 100%);
}
</style>
