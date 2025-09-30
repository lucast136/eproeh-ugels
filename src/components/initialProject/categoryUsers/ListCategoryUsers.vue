<template>
  <div>
    <SingleTable
      ref="listCategories"
      :columns="columns"
      title="Categoría"
      row-key="id"
      urlGet="/categoryuser"
      @onAdd="refFormCategoryUser.openDialog()"
      @onEdit="refFormCategoryUser.openDialog($event)"
      @onSelectRow="getRolesUser($event)"
    />
  </div>
  <FormCategoryUser ref="refFormCategoryUser" @onSaved="listCategories.updateRecords($event)" />
</template>
<script setup>
import { ref } from 'vue'
import FormCategoryUser from 'src/components/initialProject/categoryUsers/FormCategoryUser.vue'
import SingleTable from '../tables/SingleTable.vue'

const emit = defineEmits(['getCategoryRoles'])

const listCategories = ref()
const getRolesUser = (selection) => {
  if (selection.added) {
    emit('getCategoryRoles', selection.keys[0])
  }
}

const refFormCategoryUser = ref()
const columns = [
  { name: 'name', label: 'NOMBRE', align: 'left', field: 'name' },
  { name: 'description', label: 'DESCRIPCIÓN', align: 'center', field: 'description' },
]
</script>
