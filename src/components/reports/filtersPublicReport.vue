<template>
  <div class="row q-pa-sm text-center text-h6 text-white bg-teal">
    <span>Filtros</span> <q-space></q-space> <q-icon name="filter_alt" size="sm"></q-icon>
  </div>
  <q-list>
    <q-item>
      <q-item-section>
        <SingleSelectV2
          label="Año"
          urlAPI="/academic-years/search"
          option-value="id"
          option-label="year"
          :filled="false"
          :use-input="false"
          @onSelectionchanged="academicYear = $event"
        />
      </q-item-section>
    </q-item>
    <q-item>
      <q-item-section>
        <SingleSelectV2
          label="Nivel"
          urlAPI="/type-ies/search"
          option-value="id"
          option-label="name"
          :filled="false"
          use-chips=""
          multiple=""
          :use-input="false"
          @onSelectionchanged="typeIEs = $event"
        />
      </q-item-section>
    </q-item>
    <q-item>
      <q-item-section>
        <SingleSelectV2
          label="Tipo"
          urlAPI="/institution-characteristics/search"
          option-value="id"
          option-label="name"
          :filled="false"
          use-chips=""
          multiple=""
          :use-input="false"
          :filterBy="filtersTypeIE"
          @onSelectionchanged="iECharacs = $event"
        />
      </q-item-section>
    </q-item>
    <q-item>
      <q-item-section>
        <SingleSelectV2
          label="Distrito"
          urlAPI="/districtsr/search"
          option-value="id"
          option-label="name"
          use-chips=""
          multiple=""
          :options-content="['name', 'province.name']"
          charConcat="/ "
          :use-input="true"
          :filled="false"
          @onSelectionchanged="localities = $event"
        />
      </q-item-section>
    </q-item>
    <q-item>
      <q-item-section>
        <SingleSelectV2
          label="Institución Educativa"
          urlAPI="/educational-institutions/search"
          option-value="id"
          option-label="name"
          :options-content="['modular_code', 'name']"
          use-chips=""
          multiple=""
          :filled="false"
          @onSelectionchanged="educationalInstitutions = $event"
        />
      </q-item-section>
    </q-item>
    <q-item>
      <q-item-section>
        <SingleSelectV2
          label="Gestión"
          urlAPI="/management-types/search"
          option-value="id"
          option-label="name"
          use-chips=""
          multiple=""
          :use-input="false"
          :filled="false"
          @onSelectionchanged="managementTypes = $event"
        />
      </q-item-section>
    </q-item>
    <q-item>
      <q-item-section>
        <SingleSelectV2
          label="Forma de Atención"
          urlAPI="/attention-forms/search"
          option-value="id"
          option-label="name"
          use-chips=""
          multiple=""
          :use-input="false"
          :filled="false"
          @onSelectionchanged="attentionForms = $event"
        />
      </q-item-section>
    </q-item>
    <q-item>
      <q-item-section>
        <SingleSelectV2
          label="Grado"
          urlAPI="/education-grades/search"
          option-value="id"
          option-label="name"
          :options-content="['name', 'description']"
          charConcat=" "
          :use-input="false"
          multiple=""
          use-chips=""
          :filled="false"
          @onSelectionchanged="educationGrades = $event"
        />
      </q-item-section>
    </q-item>
    <q-item>
      <q-item-section>
        <SingleSelectV2
          label="Áreas"
          urlAPI="/subjects/search"
          option-value="id"
          option-label="name"
          use-chips=""
          :use-input="false"
          multiple=""
          :filled="false"
          @onSelectionchanged="subjects = $event"
        />
      </q-item-section>
    </q-item>
    <q-inner-loading
      :showing="loading"
      label="Recuperando Datos..."
      label-class="text-teal"
      label-style="font-size: 1.1em"
    />
  </q-list>
</template>
<script setup>
import { ref, computed, watch } from 'vue'
import SingleSelectV2 from 'src/components/initialProject/selects/SingleSelectV2.vue'
import { useReports } from 'src/composables/useReports'

const { getScoreStudents, loading } = useReports()

const emit = defineEmits(['onGetData'])
// variables apra los filtros
const academicYear = ref(null)
const typeIEs = ref([])
const iECharacs = ref([])
const localities = ref([])
const educationalInstitutions = ref([])
const managementTypes = ref([])
const attentionForms = ref([])
const educationGrades = ref([])
const subjects = ref([])

//funciones computables que crean filters
const filtersTypeIE = computed(() => {
  let filters = []
  if (typeIEs.value && typeIEs.value.length > 0) {
    const ids = typeIEs.value.map((item) => item.id)
    filters.push({ field: 'type_i_e_id', operator: 'in', value: ids })
  }
  return filters
})

const filterFinalJson = computed(() => ({
  academic_year: academicYear.value ? academicYear.value.id : null,
  category_test_id: 1,
  institution_characteristic_ids: iECharacs.value?.map((item) => item.id) || [],
  district_ids: localities.value?.map((item) => item.id) || [],
  type_i_e_ids: typeIEs.value?.map((item) => item.id) || [],
  educational_institution_ids: educationalInstitutions.value?.map((item) => item.id) || [],
  management_type_ids: managementTypes.value?.map((item) => item.id) || [],
  attention_form_ids: attentionForms.value?.map((item) => item.id) || [],
  education_grade_ids: educationGrades.value?.map((item) => item.id) || [],
  subject_ids: subjects.value?.map((item) => item.id) || [],
}))

watch(
  filterFinalJson,
  async (newVal) => {
    // console.log('filters', newVal)
    const response = await getScoreStudents(newVal)
    emit('onGetData', response.data)
    // console.log('response', response.data)
  },
  { immediate: false },
)
</script>
