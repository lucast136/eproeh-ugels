<template>
  <q-layout>
    <q-page-container>
      <q-page class="flex bg-image flex-center">
        <q-card
          class="animated backInLeft"
          style="border-radius: 10px"
          v-bind:style="$q.screen.lt.sm ? { width: '80%' } : { width: '30%' }"
        >
          <q-card-section>
            <q-avatar
              size="103px"
              class="absolute-center shadow-10"
              :class="Dark.isActive ? 'bg-red-5' : 'bg-white'"
            >
              <img :src="appStore.logoSrc" />
            </q-avatar>
          </q-card-section>
          <q-card-section>
            <div class="text-center q-pt-lg">
              <div class="col text-h6 ellipsis">Bienvenido de Nuevo</div>
            </div>
          </q-card-section>
          <q-card-section>
            <q-form class="q-gutter-md" @submit="login">
              <q-input
                filled
                v-model="email"
                label="Email"
                lazy-rules
                :rules="[
                  (val) => (val && val.length > 0) || 'Ingrese Email',
                  (val) => /.+@.+\..+/.test(val) || 'Ingrese un Email válido',
                ]"
              />

              <q-input
                :type="isPwd ? 'password' : 'text'"
                filled
                v-model="password"
                label="Contraseña"
                lazy-rules
                :rules="[(val) => (val && val.length > 0) || 'Ingrese Contraseña']"
              >
                <template v-slot:append>
                  <q-icon
                    :name="isPwd ? 'visibility_off' : 'visibility'"
                    class="cursor-pointer"
                    @click="isPwd = !isPwd"
                  />
                </template>
              </q-input>

              <div class="row rounded-borders">
                <div class="col">
                  <div class="row q-col-gutter-lg">
                    <div class="col-6">
                      <q-checkbox
                        v-model="remenber"
                        :dark="Dark.isActive"
                        label="Recuérdame"
                        color="teal"
                      />
                    </div>
                    <div class="col-6">
                      <q-btn
                        flat
                        rounded
                        text-color="secondary"
                        class="full-width"
                        label="Olvidé mi clave"
                        to="/recovery"
                      />
                    </div>
                    <div class="col-6">
                      <q-btn
                        :disable="clickedButton"
                        :loading="progressQuery"
                        :percentage="progressPercentage"
                        icon="login"
                        type="submit"
                        rounded
                        class="full-width"
                        color="positive"
                      >
                        Ingresar
                        <template v-slot:loading>
                          <q-spinner-gears class="on-left" />
                          Validando...
                        </template>
                      </q-btn>
                    </div>
                    <div class="col-6">
                      <q-btn
                        color="accent"
                        outline
                        rounded
                        icon="app_registration"
                        text-color="purple"
                        class="full-width"
                        label="Registrarme"
                        to="/registeruser"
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
import { Dark, useQuasar } from 'quasar'
import { onMounted, ref } from 'vue'
import { api } from 'boot/axios'
import { useAppStore } from 'src/stores/useAppStore'
import { useRouter } from 'vue-router'

const router = useRouter()
const appStore = useAppStore()
const $q = useQuasar()
const progressQuery = ref(false)
const progressPercentage = ref(0)
const clickedButton = ref(false)
const intents = ref(0)

const isPwd = ref(true)
const email = ref('')
const password = ref('')

const checkLastTimeIntent = () => {
  const prefijoApp = appStore.prefijoApp

  const storedTimeString = localStorage.getItem(prefijoApp + '_fechaHoraSession')

  if (!storedTimeString) {
    return 0
  }

  try {
    const storedTime = new Date(JSON.parse(storedTimeString))
    const currentTime = new Date()

    // Validar que la fecha almacenada sea válida
    if (isNaN(storedTime.getTime())) {
      console.error('Invalid stored time format')
      return 0
    }

    // Calcular la diferencia en milisegundos y convertir a minutos
    const differenceInMinutes = (currentTime - storedTime) / (1000 * 60)
    // console.log('Diferencia en minutos desde el último intento:', differenceInMinutes)
    // Retornar la diferencia absoluta para evitar valores negativos
    return Math.abs(differenceInMinutes)
  } catch (error) {
    console.error('Error parsing stored time:', error)
    return 0
  }
}

onMounted(async () => {
  const prefijoApp = appStore.prefijoApp

  if (appStore.tokenApp !== '' && checkLastTimeIntent() < 5) {
    router.push('/')
  }
  if (localStorage.getItem(prefijoApp + '_intents') === null) {
    // Si no existe, inicializarlo con 0
    localStorage.setItem(prefijoApp + '_intents', 0)
  } else {
    // Si existe, puedes obtener su valor
    intents.value = parseInt(localStorage.getItem(prefijoApp + '_intents'), 10)
  }
})

const login = async () => {
  intents.value++

  if (intents.value > 3 && checkLastTimeIntent() < 5) {
    $q.notify({
      color: 'negative',
      position: 'top-right',
      message: 'Ud. ha Superado los Intentos, espere 5 minutos para intentar nuevamente',
      icon: 'report_problem',
    })
    return
  }
  // cambiando los progress
  progressQuery.value = true
  progressPercentage.value = 50
  clickedButton.value = true
  // preprarando el json
  const credenciales = {
    email: email.value,
    password: password.value,
  }
  const fechaHoraActual = new Date() // Obtiene la fecha y hora actual
  const fechaHoraString = JSON.stringify(fechaHoraActual)
  const prefijoApp = appStore.prefijoApp
  try {
    const response = await api.post('/auth/login', credenciales)

    const token = response.data.token.substring(response.data.token.indexOf('|') + 1)
    const dataUser = JSON.stringify(response.data.data)
    localStorage.setItem(prefijoApp + '_fechaHoraSession', fechaHoraString)
    localStorage.setItem(prefijoApp + '_token', token)
    localStorage.setItem(prefijoApp + '_dataUser', dataUser)
    localStorage.setItem(prefijoApp + '_intents', 0)
    appStore.setTokenApp(token)
    appStore.setDataUser(response.data.data)
    // console.log(response)
    router.push('/')
  } catch (error) {
    console.log(error)
    localStorage.setItem(prefijoApp + '_fechaHoraSession', fechaHoraString)
    localStorage.setItem(prefijoApp + '_intents', intents.value)
    clickedButton.value = false
    progressQuery.value = false
    progressPercentage.value = 0
    $q.notify({
      color: 'negative',
      position: 'top-right',
      message: error.response.data.message,
      icon: 'report_problem',
    })
  }
}

const remenber = ref(false)
</script>

<style scoped>
.bg-image {
  background-image: linear-gradient(120deg, #080e1a 0%, #6259ca 100%);
}
</style>
