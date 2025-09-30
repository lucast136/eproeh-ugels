// src/stores/appStore.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { Dark } from 'quasar'
//importaciones para los logos
import logoWhite from '../assets/logo ugel-hvca.png'
import logoNormal from '../assets/logo ugel-hvca.png'

export const useAppStore = defineStore('app', () => {
  // Estado del store
  const nombreApp = ref('EPROEH UGEL - HVCA')
  const idModulo = ref(1)
  const prefijoApp = ref('EPROEH')
  const urlApi = ref('https://eproeh.ugelhuancavelica.gob.pe/back/public/api')
  // const urlApi = ref('https://eproeh.dylgsolutionssac.net.pe/back/public/api')
  // const urlApi = ref('http://localhost:8000/api')
  const tokenApp = ref('')
  const dataUser = ref({})
  const listComponents = ref([])
  const tokenValido = ref(false)
  const modeApp = ref('development')

  // Acción para inicializar el store
  const initializeStore = () => {
    const storedToken = localStorage.getItem(prefijoApp.value + '_token')
    const storedDataUser = localStorage.getItem(prefijoApp.value + '_dataUser')

    if (storedToken) {
      tokenApp.value = storedToken
      // validateToken() // Validar el token si es necesario
    }

    if (storedDataUser) {
      dataUser.value = JSON.parse(storedDataUser)
    }
  }

  // Acciones (mutaciones y métodos) del store
  const setTokenApp = (token) => {
    tokenApp.value = token
  }

  const setDataUser = (userData) => {
    dataUser.value = userData
  }

  const addComponent = (component) => {
    listComponents.value.push(component)
  }

  const validateToken = () => {
    // Aquí podrías realizar una validación del token
    tokenValido.value = !!tokenApp.value // Ejemplo simple de validación
  }
  const logoSrc = computed(() => (Dark.isActive ? logoWhite : logoNormal))
  return {
    nombreApp,
    idModulo,
    prefijoApp,
    urlApi,
    tokenApp,
    dataUser,
    listComponents,
    tokenValido,
    modeApp,
    logoSrc,
    setTokenApp,
    setDataUser,
    addComponent,
    validateToken,
    initializeStore,
  }
})
