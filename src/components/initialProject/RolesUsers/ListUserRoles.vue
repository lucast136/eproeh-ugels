<template>
  <div >
     <SingleTable
       :columns="columns"
       :getDataDefault="false"
       title="Roles de Categoría"
       row-key="id"
       @onAdd="openNew()"
       ref="singleTableRef"
     >
     <template #add-components>
      <q-btn color="primary" size="sm" label="Módulo" icon-right="expand_more">
        <q-menu>
          <div class="row no-wrap q-pa-md">
            <SingleSelect style="width: 200px;"
                    urlAPI="/modules/search"
                    label="Módulo"
                    optionValue="id"
                    optionLabel="name"
                    :use-input="false"
                    :filterArray="{
                        filters: [

                        ]
                      }"
                      @on-selectionchanged="setModuleId($event)"
                    />
          </div>
        </q-menu>
      </q-btn>
      </template>
    </SingleTable>
    <singleForm ref="refSingleForm"
    titleForm="Roles de Usuario"
    :form-attributes="attrs"
    :urlAPI="appStore.urlApi+'/rolesusers'"

     />
     </div>
     <!-- <FormCategoryUser ref="refFormCategoryUser" /> -->
   </template>
<script setup>
import { ref } from 'vue'
import SingleSelect from '../selects/SingleSelect.vue'
import SingleTable from '../tables/SingleTable.vue'
import singleForm from '../forms/singleForm.vue'
import { useAppStore } from 'src/stores/useAppStore'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const appStore = useAppStore()
const singleTableRef = ref()

const refSingleForm = ref()
const moduleId = ref(0)
const categoryUserId = ref(0)

const attrs = ref([

  {
    Field: 'category_users_id',
    Type: 'select',
    label: 'Categoría *',
    dense: true,
    vModel: 0,
    class: 'col-lg-6 col-md-6 col-sm-12 col-xs-12',
    selectProps: {
      urlAPI: '/categoryuser/search',
      label: 'Categoría',
      optionValue: 'id',
      optionLabel: 'name',
      required: 'una Categoría',
      useInput: true,
      filterArray: {
        filters: [
          {
            field: 'id',
            operator: 'like',
            value: '%'
          }
        ]
      }
    }
  },
  {
    Field: 'mains_id',
    Type: 'select',
    label: 'Menú *',
    dense: true,
    vModel: 0,
    class: 'col-lg-6 col-md-6 col-sm-12 col-xs-12',
    selectProps: {
      urlAPI: '/mains/search',
      label: 'Menú',
      optionValue: 'id',
      optionLabel: 'name',
      required: 'un Menú',
      useInput: true,
      filterArray: {
        filters: [
          {
            field: 'modules_id',
            operator: 'like',
            value: '1'
          }
        ]
      }
    }
  },
  {
    Field: 'access',
    Type: 'text',
    label: 'Acceso',
    dense: true,
    maxlength: '1',
    vModel: 0,
    rules: [(val) => (val && val.length > 0) || 'Ingrese su Acceso'],
    class: 'col-lg-6 col-md-6 col-sm-12 col-xs-12'
  },
  {
    Field: 'Permisos',
    Type: 'text',
    label: 'Acceso',
    dense: true,
    maxlength: '800',
    vModel: '',
    rules: '',
    class: 'col-lg-6 col-md-6 col-sm-12 col-xs-12'
  }
])
const openNew = () => {
  if (moduleId.value) {
    refSingleForm.value.open()
  } else {
    $q.notify({
      color: 'negative',
      position: 'top-right',
      message: 'Por favor Seleccione un Módulo',
      icon: 'warning'
    })
  }
}
const setModuleId = (module) => {
  moduleId.value = module.id
  if (categoryUserId.value > 0) {
    singleTableRef.value.getDataFromAPI(appStore.urlApi + '/category-users/' + categoryUserId.value + '/roles-by-module/' + moduleId.value)
    console.log(appStore.urlApi + '/category-users/' + categoryUserId.value + '/roles-by-module/' + moduleId.value)
  }
}
const setCategoryUserId = (catId) => {
  categoryUserId.value = catId
  if (moduleId.value > 0) {
    singleTableRef.value.getDataFromAPI(appStore.urlApi + '/category-users/' + categoryUserId.value + '/roles-by-module/' + moduleId.value)
    // console.log('llamar al altabla su cargada desde categria')
  }
}

const columns = [
  { name: 'name', label: 'NOMBRE', align: 'left', field: 'name' },
  { name: 'route', label: 'DESCRIPCIÓN', align: 'center', field: 'route' }
]

defineExpose({ setCategoryUserId })
</script>
