<template>
  <q-card class="q-ma-sm">
    <q-card-section class="q-pa-sm">
      <div class="text-h6">Datos del Usuario</div>
    </q-card-section>
    <q-form @submit="saveUser()">
      <q-list class="row items-center">
        <q-item class="col-xs-12 justify-center">
          <q-avatar size="150px">
            <img
              v-if="user.image"
              :src="user.image"
              style="width: 150px; height: 150px; border-radius: 50%"
            />
            <q-icon size="150px" v-else name="account_circle" />
          </q-avatar>
          <q-btn
            style="position: absolute; right: inherit; bottom: 0"
            icon="camera"
            color="secondary"
            size="13px"
            @click="openFileExplorer"
          >
            <q-tooltip> Cambiar Imagen </q-tooltip>
          </q-btn>
        </q-item>
        <q-item class="col-xs-12 col-sm-12 col-md-3 col-lg-3">
          <q-item-section>
            <q-input
              v-model="user.DNI"
              label="DNI"
              dense
              maxlength="10"
              disable=""
              color="secondary"
              :rules="[(val) => (val && val.length > 0) || 'Ingrese DNI']"
            />
          </q-item-section>
        </q-item>
        <q-item class="col-xs-12 col-sm-12 col-md-3 col-lg-3">
          <q-item-section>
            <q-input
              v-model="user.name"
              label="Nombre"
              dense
              color="secondary"
              :rules="[(val) => (val && val.length > 0) || 'Ingrese Nombre']"
            />
          </q-item-section>
        </q-item>
        <q-item class="col-xs-12 col-sm-12 col-md-3 col-lg-3">
          <q-item-section>
            <q-input
              v-model="user.last_name"
              label="Apellidos"
              dense
              color="secondary"
              :rules="[(val) => (val && val.length > 0) || 'Ingrese Apellidos']"
            />
          </q-item-section>
        </q-item>
        <q-item class="col-xs-12 col-sm-12 col-md-3 col-lg-3">
          <q-item-section>
            <q-input
              v-model="user.email"
              disable=""
              type="email"
              label="Email"
              dense
              color="secondary"
              :rules="[
                (val) => (val && val.length > 0) || 'Ingrese Email',
                (val) => /.+@.+\..+/.test(val) || 'Ingrese un Email válido',
              ]"
            />
          </q-item-section>
        </q-item>
        <q-item class="col-xs-12 col-sm-12 col-md-3 col-lg-3">
          <q-item-section>
            <q-input
              v-model="user.address"
              label="Dirección"
              dense
              color="secondary"
              :rules="[(val) => (val && val.length > 0) || 'Ingrese su Dirección']"
            />
          </q-item-section>
        </q-item>
        <q-item class="col-xs-12 col-sm-12 col-md-3 col-lg-3">
          <q-item-section>
            <q-input
              v-model="user.city"
              label="Ciudad"
              dense
              color="secondary"
              :rules="[(val) => (val && val.length > 0) || 'Ingrese su Ciudad']"
            />
          </q-item-section>
        </q-item>
        <q-item class="col-xs-12 col-sm-12 col-md-3 col-lg-3">
          <q-item-section>
            <q-input
              v-model="user.postal_code"
              label="Código Postal"
              dense
              color="secondary"
              :rules="[(val) => (val && val.length > 0) || 'Ingrese su Cód. Postal']"
            />
          </q-item-section>
        </q-item>
        <q-item class="col-xs-12 col-sm-12 col-md-3 col-lg-3">
          <q-item-section>
            <q-input
              v-model="user.phone"
              label="Teléfono"
              dense
              color="secondary"
              :rules="[(val) => (val && val.length > 0) || 'Ingrese su Teléfono']"
            />
          </q-item-section>
        </q-item>

        <q-item class="col-xs-12 col-sm-12 col-md-3 col-lg-3">
          <q-item-section>
            <q-input
              v-model="user.password"
              label="Contraseña"
              :type="isPwd ? 'password' : 'text'"
              :rules="[
                (val) => !!val || 'Ingrese Contraseña',
                (val) => val.length >= 8 || 'La Contraseña debe tener al menos 8 caracteres',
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
        <q-item class="col-xs-12 col-sm-12 col-md-3 col-lg-3">
          <q-item-section>
            <q-input
              v-model="user.password_confirm"
              label="Contraseña"
              :type="isPwdConf ? 'password' : 'text'"
              :rules="[
                (val) => (val && val.length > 0) || 'Confirme Contraseña',
                (val) => val !== password || 'Las contraseñas no coinciden',
              ]"
            >
              <template v-slot:append>
                <q-icon
                  :name="isPwdConf ? 'visibility_off' : 'visibility'"
                  class="cursor-pointer"
                  @click="isPwdConf = !isPwdConf"
                />
              </template>
            </q-input>
          </q-item-section>
        </q-item>
      </q-list>
      <q-card-actions align="center">
        <q-btn type="submit" rounded icon="app_registration" color="positive">Guardar</q-btn>
      </q-card-actions>
    </q-form>
  </q-card>
</template>
<script setup>
import { onMounted, ref } from 'vue'
import { useAppStore } from 'src/stores/useAppStore'
import { api } from 'boot/axios'

const appStore = useAppStore()

const isPwd = ref(true)
const isPwdConf = ref(true)
const user = ref({
  id: 0,
  DNI: '',
  name: '',
  last_name: '',
  email: '',
  password: null,
  password_confirm: null,
  image: null,
  address: '',
  city: '',
  postal_code: '',
  phone: '',
})

onMounted(() => {
  console.log('appStore.dataUser', appStore.dataUser)
  user.value = {
    id: appStore.dataUser.id,
    DNI: appStore.dataUser.DNI,
    name: appStore.dataUser.name,
    last_name: appStore.dataUser.last_name,
    email: appStore.dataUser.email,
    password: null,
    password_confirm: null,
    image: appStore.dataUser.image,
    address: appStore.dataUser.address,
    city: appStore.dataUser.city,
    postal_code: appStore.dataUser.postal_code,
    phone: appStore.dataUser.phone,
  }
})

// funcion para gaurdar los datos del usuario
const saveUser = async () => {
  try {
    const urlAPI = '/users/' + user.value.id
    const response = await api.put(urlAPI, user.value, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + appStore.tokenApp,
      },
    })
    const prefijoApp = appStore.prefijoApp
    localStorage.setItem(prefijoApp + '_dataUser', response.data.data)
    appStore.setDataUser(response.data.data)
  } catch (error) {
    console.log('error', error)
  }
}

// funcion para abrir el expliarador de archivos y leer la imagen en base64
// y asignarla a la variable user.image
const openFileExplorer = () => {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'image/*'
  input.onchange = (event) => {
    const file = event.target.files[0]
    const reader = new FileReader()
    reader.onloadend = () => {
      user.value.image = reader.result
    }
    if (file) {
      reader.readAsDataURL(file)
    }
  }
  input.click()
}
</script>
