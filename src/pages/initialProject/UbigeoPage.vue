<template>
  <q-page class="q-scroll fit" :class="Dark.isActive ? 'bg-dark' : 'bg-grey-2'">
    <q-scroll-area style="height: 85vh" class="scroll">
      <q-list class="row">
        <q-item class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
          <q-item-section>
            <ListCountry @onSelected="getRegions($event)" />
          </q-item-section>
        </q-item>
        <q-item class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
          <q-item-section id="list-regions">
            <ListRegion
              ref="listRegionRef"
              :titleAdd="countryName"
              :countryId="countryId"
              @onSelected="getProvinces($event)"
            />
          </q-item-section>
        </q-item>
        <q-item class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
          <q-item-section id="list-provinces">
            <ListProvinces
              ref="listProvincesRef"
              :titleAdd="regionName"
              :regionId="regionId"
              @onSelected="getDistricts($event)"
            />
          </q-item-section>
        </q-item>
        <q-item class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
          <q-item-section id="list-districts">
            <ListDistricts
              ref="ListDistrictsRef"
              :titleAdd="provinceName"
              :provinceId="provinceId"
              @onSelected="getLocalities($event)"
            />
          </q-item-section>
        </q-item>
        <q-item class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
          <q-item-section id="list-localities">
            <ListLocalities
              ref="ListLocalitiesRef"
              :titleAdd="districtName"
              :districtId="districtId"
            />
          </q-item-section>
        </q-item>
      </q-list>
    </q-scroll-area>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { Dark } from 'quasar'
import ListCountry from 'src/components/initialProject/countries/ListCountry.vue'
import ListRegion from 'src/components/initialProject/regions/ListRegion.vue'
import ListProvinces from 'src/components/initialProject/provinces/ListProvinces.vue'
import ListDistricts from 'src/components/initialProject/districts/ListDistricts.vue'
import ListLocalities from 'src/components/initialProject/localities/ListLocalities.vue'
// import { scroll } from 'quasar'

// const { getScrollTarget, setVerticalScrollPosition } = scroll

const countryName = ref('')
const countryId = ref(0)
const listRegionRef = ref(null)
const regionName = ref('')
const regionId = ref(0)
const listProvincesRef = ref(null)
const provinceName = ref('')
const provinceId = ref(0)
const ListDistrictsRef = ref(null)
const ListLocalitiesRef = ref(null)
const districtName = ref('')
const districtId = ref(0)

const getRegions = (country) => {
  if (!country) {
    return
  }
  // console.log(country)
  // listRegionRef.value.scrollIntoView({ behavior: 'smooth' })
  countryName.value = country.name
  countryId.value = country.id
  listRegionRef.value.getData('/country/' + country.id + '/regions/search')
  // Hacer scroll hacia el componente ListRegion
  const listRegionsElement = document.getElementById('list-regions')
  if (listRegionsElement) {
    listRegionsElement.scrollIntoView({ behavior: 'smooth' })
  }
}
const getProvinces = (region) => {
  if (!region) {
    return
  }
  regionName.value = region.name
  regionId.value = region.id
  listProvincesRef.value.getData('/region/' + region.id + '/provinces/search')
  // Hacer scroll hacia el componente ListRegion
  const listProvincesElement = document.getElementById('list-provinces')
  if (listProvincesElement) {
    listProvincesElement.scrollIntoView({ behavior: 'smooth' })
  }
}
const getDistricts = (province) => {
  if (!province) {
    return
  }
  provinceName.value = province.name
  provinceId.value = province.id
  // console.log(province.id)
  ListDistrictsRef.value.getData('/province/' + province.id + '/districts/search')
  // Hacer scroll hacia el componente ListRegion
  const listDistrictsElement = document.getElementById('list-districts')
  if (listDistrictsElement) {
    listDistrictsElement.scrollIntoView({ behavior: 'smooth' })
  }
}
const getLocalities = (district) => {
  if (!district) {
    return
  }
  districtName.value = district.name
  districtId.value = district.id
  // console.log(district.id)
  ListLocalitiesRef.value.getData('/district/' + district.id + '/localities/search')
  // Hacer scroll hacia el componente ListRegion
  const listLocalitiesElement = document.getElementById('list-localities')
  if (listLocalitiesElement) {
    listLocalitiesElement.scrollIntoView({ behavior: 'smooth' })
  }
}
// takes an element object
// const scrollToElement = (el) => {
//   const target = getScrollTarget(el)
//   const offset = el.offsetTop
//   const duration = 1000
//   setVerticalScrollPosition(target, offset, duration)
// }
</script>
