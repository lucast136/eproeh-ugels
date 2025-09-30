<template>
  <q-card style="height: 60vh; min-height: 60vh">
    <q-card-section class="fit row items-center content-start">
      <EchartComponent :option="chartOption" height="400px" />
    </q-card-section>

    <q-inner-loading
      :showing="loadingData"
      label="Recuperando Datos..."
      label-class="text-teal"
      label-style="font-size: 1.1em"
    />
  </q-card>
</template>
<script setup>
import { ref, watch, computed } from 'vue'
import EchartComponent from 'src/components/Echarts/EchartComponent.vue'

const props = defineProps({
  dataReport: {
    type: Array,
    default: () => [],
    required: true,
  },
})

const constructDataOptions = (data) => {
  console.log('Data recibida (PIE):', data) // Debug

  const levelCounts = {
    'C: En Inicio': 0,
    'B: En Proceso': 0,
    'A: Logrado': 0,
    'AD: Destacado': 0,
  }

  data.forEach((item) => {
    // Usar directamente el status que viene del backend
    const level = item.status

    console.log(`Procesando (PIE): ${item.first_name} ${item.last_name} - Status: ${level}`) // Debug

    if (level && Object.prototype.hasOwnProperty.call(levelCounts, level)) {
      levelCounts[level] += 1
    }
  })

  const totalStudents = data.length

  console.log('Conteos finales (PIE):', levelCounts) // Debug
  console.log('Total estudiantes (PIE):', totalStudents) // Debug

  return {
    levelCounts,
    totalStudents,
    chartData: Object.entries(levelCounts).map(([level, count]) => ({
      level,
      count,
      percentage: totalStudents > 0 ? ((count / totalStudents) * 100).toFixed(1) : 0,
    })),
  }
}

const chartOption = ref({
  title: {
    text: 'Distribución de Niveles de Logro - 2025',
    left: 'center',
    textStyle: {
      fontSize: 18,
      fontWeight: 'bold',
    },
  },
  tooltip: {
    trigger: 'item',
    formatter: function (params) {
      return `${params.name}<br/>Estudiantes: ${params.value}<br/>Porcentaje: ${params.percent}%`
    },
  },
  legend: {
    orient: 'horizontal',
    bottom: '10px',
    left: 'center',
  },
  series: [
    {
      name: 'Niveles de Logro',
      type: 'pie',
      radius: ['40%', '70%'],
      center: ['50%', '50%'],
      data: [],
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)',
        },
      },
      label: {
        show: true,
        formatter: '{b}: {c} ({d}%)',
      },
    },
  ],
  color: ['#ff6b6b', '#feca57', '#48cae4', '#06d6a0'],
})

const loadingData = ref(false)

// Computed para procesar los datos del reporte
const processedData = computed(() => {
  console.log('Props dataReport (PIE):', props.dataReport) // Debug

  if (!props.dataReport || props.dataReport.length === 0) {
    console.log('No hay datos para procesar (PIE)') // Debug
    return {
      levelCounts: {
        'C: En Inicio': 0,
        'B: En Proceso': 0,
        'A: Logrado': 0,
        'AD: Destacado': 0,
      },
      totalStudents: 0,
      chartData: [],
    }
  }

  const result = constructDataOptions(props.dataReport)
  console.log('Resultado processedData (PIE):', result) // Debug
  return result
})

// Watch para actualizar el gráfico cuando cambian los datos
watch(
  () => processedData.value,
  (newData) => {
    const chartData = newData.chartData.map((item) => ({
      name: item.level,
      value: item.count,
    }))

    chartOption.value.series[0].data = chartData

    // Actualizar título con total de estudiantes
    chartOption.value.title.text = `Distribución de Niveles de Logro - 2025 (${newData.totalStudents} estudiantes)`
  },
  { immediate: true, deep: true },
)
</script>
