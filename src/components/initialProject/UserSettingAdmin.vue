<template>
  <q-menu>
    <div class="row no-wrap q-pa-md">
      <div class="column">
        <div class="text-h6 q-mb-md">Configuración</div>
        <q-list dense>
          <q-item clickable v-close-popup to="/profile">
            <q-item-section>Perfíl</q-item-section>
          </q-item>
          <q-item clickable v-close-popup>
            <q-item-section>Ayuda</q-item-section>
          </q-item>
        </q-list>
      </div>

      <q-separator vertical inset class="q-mx-lg" />

      <div class="column items-center">
        <q-avatar size="72px">
          <img v-if="appStore.dataUser.image" :src="appStore.dataUser.image" />
          <q-icon v-else name="account_circle" size="72px" />
        </q-avatar>

        <div class="text-subtitle1 q-mt-md q-mb-xs">{{ appStore.dataUser.name }}</div>
        <q-btn
          color="primary"
          label="Salir"
          push
          icon="logout"
          size="sm"
          v-close-popup
          @click="logOut"
        />
      </div>
    </div>
  </q-menu>
</template>
<script setup>
import { useAppStore } from 'src/stores/useAppStore'
import { useQuasar } from 'quasar'
import { api } from 'boot/axios'
import { useRouter } from 'vue-router'

const appStore = useAppStore()
const router = useRouter()
const $q = useQuasar()

const logOut = async () => {
  const prefijoApp = appStore.prefijoApp
  try {
    const urlAPI = appStore.urlApi

    await api.post(
      urlAPI + '/auth/logout',
      {},
      {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + appStore.tokenApp
        }
      }
    )

    localStorage.removeItem(prefijoApp + '_fechaHoraSession')
    localStorage.removeItem(prefijoApp + '_token')
    localStorage.removeItem(prefijoApp + '_dataUser')
    localStorage.removeItem(prefijoApp + '_intents')
    localStorage.removeItem('data_companies')
    localStorage.removeItem('company_current')
    appStore.setTokenApp('')
    appStore.setDataUser(null)
    router.push('/login')
  } catch (error) {
    console.error('Error al cerrar sesión:', error)
    $q.notify({
      color: 'negative',
      position: 'top-right',
      message: 'Ocurrió un problema, Intente Nuevamente',
      icon: 'report_problem'
    })
  }
}
</script>
