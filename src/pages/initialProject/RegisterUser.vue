<template>
  <q-layout>
    <q-page-container>
      <q-page class="flex bg-image flex-center">
        <q-form
          @submit="save()"
          v-bind:style="$q.screen.lt.sm ? { width: '80%' } : { width: '60%' }"
        >
          <q-card class="animated backInRight" style="border-radius: 10px">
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
                <div class="col text-h6 ellipsis">Registro de Nuevo Usuario</div>
              </div>
            </q-card-section>
            <q-card-section class="q-pa-sm">
              <q-list class="row">
                <q-item class="col-lg-2 col-md-2 col-sm-6 col-xs-6">
                  <q-item-section>
                    <q-input
                      type="text"
                      v-model="DNI"
                      dense
                      maxlength="8"
                      label="DNI*"
                      :rules="[
                        (val) => (val && val.length > 0) || 'Ingrese DNI',
                        (val) => /^\d+$/.test(val) || 'Solo se permiten números',
                        (val) =>
                          (val && val.length === 8) || 'El DNI debe tener exactamente 8 dígitos',
                      ]"
                    />
                  </q-item-section>
                </q-item>
                <q-item class="col-lg-4 col-md-4 col-sm-6 col-xs-6">
                  <q-item-section>
                    <q-input
                      dense
                      v-model="name"
                      label="Nombres*"
                      maxlength="100"
                      :rules="[(val) => (val && val.length > 0) || 'Ingrese Nombres']"
                    />
                  </q-item-section>
                </q-item>
                <q-item class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                  <q-item-section>
                    <q-input
                      dense
                      v-model="lastName"
                      maxlength="100"
                      label="Apellidos*"
                      :rules="[(val) => (val && val.length > 0) || 'Ingrese Apellidos']"
                    />
                  </q-item-section>
                </q-item>
                <q-item class="col-lg-4 col-md-4 col-sm-6 col-xs-6">
                  <q-item-section>
                    <q-input
                      dense
                      type="text"
                      v-model="postalCode"
                      label="Código Modular"
                      maxlength="10"
                      :rules="[
                        (val) => (val && val.length > 0) || 'Ingrese Código Modular',
                        (val) => /^\d+$/.test(val) || 'Solo se permiten números',
                      ]"
                    />
                  </q-item-section>
                </q-item>
                <q-item class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
                  <q-item-section>
                    <q-input
                      dense
                      v-model="email"
                      maxlength="100"
                      type="email"
                      label="Email"
                      :rules="[
                        (val) => (val && val.length > 0) || 'Ingrese Email',
                        (val) => /.+@.+\..+/.test(val) || 'Ingrese un Email válido',
                      ]"
                    />
                  </q-item-section>
                </q-item>
                <q-item class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
                  <q-item-section>
                    <q-input
                      autogrow
                      v-model="address"
                      maxlength="150"
                      dense
                      label="Dirección*"
                      :rules="[(val) => (val && val.length > 0) || 'Ingrese su Dirección']"
                    />
                  </q-item-section>
                </q-item>
                <q-item class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
                  <q-item-section>
                    <q-input
                      dense
                      v-model="city"
                      label="Ciudad"
                      :rules="[(val) => (val && val.length > 0) || 'Ingrese Ciudad']"
                    />
                  </q-item-section>
                </q-item>

                <q-item class="col-lg-4 col-md-4 col-sm-6 col-xs-6">
                  <q-item-section>
                    <q-input
                      dense
                      v-model="phone"
                      label="Teléfono"
                      :rules="[
                        (val) => !!val || 'Ingrese Teléfono', // Verifica que el campo no esté vacío
                        (val) => val.length >= 9 || 'El teléfono debe tener al menos 9 caracteres',
                      ]"
                    />
                  </q-item-section>
                </q-item>
                <q-item class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                  <q-item-section>
                    <q-input
                      v-model="password"
                      label="Contraseña"
                      :type="isPwd ? 'password' : 'text'"
                      :rules="[
                        (val) => !!val || 'Ingrese Contraseña',
                        (val) =>
                          val.length >= 8 || 'La Contraseña debe tener al menos 8 caracteres',
                      ]"
                    >
                      <template v-slot:append>
                        <q-icon
                          :name="isPwd ? 'visibility_off' : 'visibility'"
                          class="cursor-pointer"
                          @click="isPwd = !isPwd"
                        />
                      </template>
                    </q-input>
                  </q-item-section>
                </q-item>
                <q-item class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                  <q-item-section>
                    <q-item class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                      <q-item-section>
                        <q-input
                          v-model="passwordConfirm"
                          label="Confirmar Contraseña"
                          :type="isPwdC ? 'password' : 'text'"
                          :rules="[
                            (val) => (val && val.length > 0) || 'Confirme Contraseña',
                            (val) => val === password || 'Las contraseñas no coinciden',
                          ]"
                        >
                          <template v-slot:append>
                            <q-icon
                              :name="isPwdC ? 'visibility_off' : 'visibility'"
                              class="cursor-pointer"
                              @click="isPwdC = !isPwdC"
                            />
                          </template>
                        </q-input>
                      </q-item-section>
                    </q-item>
                  </q-item-section>
                </q-item>
              </q-list>
            </q-card-section>
            <q-card-actions align="center">
              <q-btn
                type="submit"
                :disable="loading"
                :loading="loading"
                rounded
                icon="app_registration"
                color="cyan"
                >Registrarme</q-btn
              >
              <q-btn to="/login" outline rounded icon="login">Iniciar Sesión</q-btn>
            </q-card-actions>
          </q-card>
        </q-form>
      </q-page>
    </q-page-container>
  </q-layout>
</template>
<script setup>
import { ref } from 'vue'
import { api } from 'boot/axios'
import { Dark } from 'quasar'
import { useAppStore } from 'src/stores/useAppStore'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'

const router = useRouter()
const appStore = useAppStore()

const $q = useQuasar()
const isPwd = ref(true)
const isPwdC = ref(true)

const DNI = ref('')
const name = ref('')
const lastName = ref('')
const email = ref('')
const password = ref('')
const passwordConfirm = ref('')
const address = ref('')
const city = ref('')
const postalCode = ref('')
const phone = ref('')
const loading = ref(false)

const save = async () => {
  const credenciales = {
    DNI: DNI.value,
    name: name.value,
    last_name: lastName.value,
    email: email.value,
    password: password.value,
    address: address.value,
    city: city.value,
    postal_code: postalCode.value,
    phone: phone.value,
  }

  try {
    const urlAPI = appStore.urlApi
    const prefijoApp = appStore.prefijoApp
    const response = await api.post(urlAPI + '/auth/register', credenciales, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    })

    const token = response.data.token.substring(response.data.token.indexOf('|') + 1)
    const fechaHoraActual = new Date() // Obtiene la fecha y hora actual
    const dataUser = JSON.stringify(response.data.data)
    const fechaHoraString = JSON.stringify(fechaHoraActual) // Convierte la fecha y hora en una cadena de texto legible
    localStorage.setItem(prefijoApp + '_fechaHoraSession', fechaHoraString)
    localStorage.setItem(prefijoApp + '_token', token)
    localStorage.setItem(prefijoApp + '_dataUser', dataUser)
    appStore.setTokenApp(token)
    appStore.setDataUser(response.data.data)
    router.push('/')
    // console.log(response.data.data)
    console.log(appStore.dataUser)
  } catch (error) {
    console.error(error)
    $q.notify({
      color: 'negative',
      position: 'top-right',
      message: error.response.data.errors
        ? Object.values(error.response.data.errors).flat().join(', ')
        : 'Error en el registro. Inténtelo nuevamente.',
      icon: 'report_problem',
    })
  }
}
</script>
<style scoped>
.bg-image {
  background-image: linear-gradient(120deg, #080e1a 0%, #6259ca 100%);
}
</style>
