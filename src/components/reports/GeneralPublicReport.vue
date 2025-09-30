<template>
  <q-card style="max-height: 60vh; min-height: 60vh">
    <q-card-section class="fit row items-center content-start q-pa-md">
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

// Función para determinar el status basado en el score (nueva escala)
const getScoreStatus = (score) => {
  const numericScore = parseFloat(score)

  if (numericScore >= 0 && numericScore <= 5) {
    return 'Previo al Inicio'
  } else if (numericScore >= 6 && numericScore <= 10) {
    return 'En Inicio'
  } else if (numericScore >= 11 && numericScore <= 15) {
    return 'En Proceso'
  } else if (numericScore >= 16 && numericScore <= 20) {
    return 'Logrado'
  } else {
    return 'Sin Clasificar'
  }
}

const constructDataOptions = (data) => {
  console.log('Data recibida:', data) // Debug

  const levelCounts = {
    'Previo al Inicio': 0,
    'En Inicio': 0,
    'En Proceso': 0,
    // prettier-ignore
    'Logrado': 0,
    'Sin Clasificar': 0,
  }

  data.forEach((item) => {
    // Calcular el status basado en el score
    const level = item.status || getScoreStatus(item.score)

    console.log(
      `Procesando: ${item.first_name} ${item.last_name} - Score: ${item.score} - Status: ${level}`,
    ) // Debug

    if (level && Object.prototype.hasOwnProperty.call(levelCounts, level)) {
      levelCounts[level] += 1
    }
  })

  const totalStudents = data.length

  console.log('Conteos finales:', levelCounts) // Debug
  console.log('Total estudiantes:', totalStudents) // Debug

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
    trigger: 'axis',
    axisPointer: {
      type: 'shadow',
    },
    formatter: function (params) {
      let total = 0
      params.forEach((item) => {
        total += item.value
      })
      let result = `${params[0].name}<br/>Total: ${total} estudiantes<br/>`
      params.forEach((item) => {
        const percentage = total > 0 ? ((item.value / total) * 100).toFixed(1) : 0
        result += `${item.seriesName}: ${item.value} (${percentage}%)<br/>`
      })
      return result
    },
  },
  legend: {
    orient: 'horizontal',
    bottom: '10px',
    left: 'center',
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '15%',
    containLabel: true,
  },
  xAxis: [
    {
      type: 'category',
      data: ['Niveles de Logro 2025'],
    },
  ],
  yAxis: [
    {
      type: 'value',
      name: 'Estudiantes',
      nameLocation: 'middle',
      nameGap: 50,
    },
  ],
  series: [
    {
      name: 'Previo al Inicio',
      type: 'bar',
      stack: 'total',
      barWidth: '60%', // Ancho de la barra
      emphasis: {
        focus: 'series',
      },
      data: [0],
      itemStyle: {
        color: '#dc3545', // Rojo más intenso para previo al inicio
      },
      label: {
        show: true,
        position: 'inside',
        formatter: function (params) {
          const percentage =
            params.value > 0 && params.data.total > 0
              ? ((params.value / params.data.total) * 100).toFixed(1)
              : 0
          return params.value > 0 ? `${percentage}%` : ''
        },
        fontSize: 12,
        fontWeight: 'bold',
        color: '#fff',
      },
    },
    {
      name: 'En Inicio',
      type: 'bar',
      stack: 'total',
      barWidth: '60%', // Ancho de la barra
      emphasis: {
        focus: 'series',
      },
      data: [0],
      itemStyle: {
        color: '#ff6b6b', // Rojo para en inicio
      },
      label: {
        show: true,
        position: 'inside',
        formatter: function (params) {
          const percentage =
            params.value > 0 && params.data.total > 0
              ? ((params.value / params.data.total) * 100).toFixed(1)
              : 0
          return params.value > 0 ? `${percentage}%` : ''
        },
        fontSize: 12,
        fontWeight: 'bold',
        color: '#fff',
      },
    },
    {
      name: 'En Proceso',
      type: 'bar',
      stack: 'total',
      barWidth: '60%', // Ancho de la barra
      emphasis: {
        focus: 'series',
      },
      data: [0],
      itemStyle: {
        color: '#feca57', // Amarillo para en proceso
      },
      label: {
        show: true,
        position: 'inside',
        formatter: function (params) {
          const percentage =
            params.value > 0 && params.data.total > 0
              ? ((params.value / params.data.total) * 100).toFixed(1)
              : 0
          return params.value > 0 ? `${percentage}%` : ''
        },
        fontSize: 12,
        fontWeight: 'bold',
        color: '#fff',
      },
    },
    {
      name: 'Logrado',
      type: 'bar',
      stack: 'total',
      barWidth: '60%', // Ancho de la barra
      emphasis: {
        focus: 'series',
      },
      data: [0],
      itemStyle: {
        color: '#06d6a0', // Verde para logrado
      },
      label: {
        show: true,
        position: 'inside',
        formatter: function (params) {
          const percentage =
            params.value > 0 && params.data.total > 0
              ? ((params.value / params.data.total) * 100).toFixed(1)
              : 0
          return params.value > 0 ? `${percentage}%` : ''
        },
        fontSize: 12,
        fontWeight: 'bold',
        color: '#fff',
      },
    },
    {
      name: 'Sin Clasificar',
      type: 'bar',
      stack: 'total',
      barWidth: '60%', // Ancho de la barra
      emphasis: {
        focus: 'series',
      },
      data: [0],
      itemStyle: {
        color: '#6c757d', // Gris para sin clasificar
      },
      label: {
        show: true,
        position: 'inside',
        formatter: function (params) {
          const percentage =
            params.value > 0 && params.data.total > 0
              ? ((params.value / params.data.total) * 100).toFixed(1)
              : 0
          return params.value > 0 ? `${percentage}%` : ''
        },
        fontSize: 12,
        fontWeight: 'bold',
        color: '#fff',
      },
    },
  ],
})

const loadingData = ref(false)

// Computed para procesar los datos del reporte
const processedData = computed(() => {
  // console.log('Props dataReport:', props.dataReport) // Debug

  if (!props.dataReport || props.dataReport.length === 0) {
    console.log('No hay datos para procesar') // Debug
    return {
      levelCounts: {
        'Previo al Inicio': 0,
        'En Inicio': 0,
        'En Proceso': 0,
        Logrado: 0,
        'Sin Clasificar': 0,
      },
      totalStudents: 0,
      chartData: [],
    }
  }

  const result = constructDataOptions(props.dataReport)
  console.log('Resultado processedData:', result) // Debug
  return result
})

// Watch para actualizar el gráfico cuando cambian los datos
watch(
  () => processedData.value,
  (newData) => {
    const total = newData.totalStudents

    // Actualizar datos de cada serie con información de total para los porcentajes
    chartOption.value.series[0].data = [
      {
        value: newData.levelCounts['Previo al Inicio'],
        total: total,
      },
    ]
    chartOption.value.series[1].data = [
      {
        value: newData.levelCounts['En Inicio'],
        total: total,
      },
    ]
    chartOption.value.series[2].data = [
      {
        value: newData.levelCounts['En Proceso'],
        total: total,
      },
    ]
    chartOption.value.series[3].data = [
      {
        value: newData.levelCounts['Logrado'],
        total: total,
      },
    ]
    chartOption.value.series[4].data = [
      {
        value: newData.levelCounts['Sin Clasificar'],
        total: total,
      },
    ]

    // Actualizar título con total de estudiantes
    chartOption.value.title.text = `Distribución de Niveles de Logro - 2025 (${newData.totalStudents} estudiantes)`

    // Actualizar etiqueta del eje X
    chartOption.value.xAxis[0].data = [`Total: ${newData.totalStudents} estudiantes`]
  },
  { immediate: true, deep: true },
)
</script>
