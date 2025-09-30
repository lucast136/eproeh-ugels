# Question Operations Component

## Descripción

`QuestionOperation.vue` es un componente completo para gestionar preguntas y opciones de un test. Permite crear, editar y eliminar preguntas con diferentes tipos de control (Texto libre, Opción múltiple, Selección múltiple).

## Características

- **Gestión completa de preguntas**: Crear, editar y eliminar preguntas
- **Tipos de control soportados**:
  - Text: Campo de texto libre
  - Radio: Opción múltiple (una sola respuesta)
  - Checkbox: Selección múltiple (múltiples respuestas)
- **Gestión de opciones**: Para preguntas de tipo Radio y Checkbox
- **Validación**: Validación de campos requeridos
- **Interfaz intuitiva**: Similar a Google Forms
- **Persistencia**: Guarda automáticamente en la base de datos

## Uso

```vue
<template>
  <QuestionOperation :test-id="selectedTestId" />
</template>

<script setup>
import QuestionOperation from 'src/components/questionOperations/QuestionOperation.vue'

const selectedTestId = ref(1) // ID del test
</script>
```

## Props

| Prop   | Tipo   | Requerido | Descripción                                 |
| ------ | ------ | --------- | ------------------------------------------- |
| testId | Number | Sí        | ID del test al que pertenecen las preguntas |

## Estructura de Datos

### Pregunta (Question)

```javascript
{
  id: 1,
  content: "¿Cuál es tu color favorito?",
  type_control: "Radio", // Text, Radio, Checkbox
  order: 1,
  is_required: true,
  score: 5,
  question_options: [...] // Array de opciones
}
```

### Opción de Pregunta (QuestionOption)

```javascript
{
  id: 1,
  option_value: "Rojo",
  order: 1,
  is_correct: true
}
```

## API Endpoints

El componente utiliza los siguientes endpoints:

- `GET /tests/{testId}/questions` - Obtener preguntas
- `POST /tests/{testId}/questions` - Crear pregunta
- `PUT /tests/{testId}/questions/{questionId}` - Actualizar pregunta
- `DELETE /tests/{testId}/questions/{questionId}` - Eliminar pregunta
- `POST /question/{questionId}/options` - Crear opción
- `PUT /question/{questionId}/options/{optionId}` - Actualizar opción
- `DELETE /question/{questionId}/options/{optionId}` - Eliminar opción

## Funcionalidades

### 1. Gestión de Preguntas

- Agregar nuevas preguntas
- Editar contenido de preguntas existentes
- Configurar tipo de control
- Establecer orden y puntaje
- Marcar como obligatoria
- Eliminar preguntas

### 2. Gestión de Opciones

- Agregar opciones para preguntas Radio/Checkbox
- Editar texto de opciones
- Configurar orden de opciones
- Marcar opciones como correctas
- Eliminar opciones

### 3. Validaciones

- Contenido de pregunta obligatorio
- Mínimo 2 opciones para preguntas Radio/Checkbox
- Validación de campos requeridos

### 4. UX/UI

- Interfaz intuitiva similar a Google Forms
- Confirmación para eliminar elementos
- Notificaciones de éxito/error
- Estados de carga
- Diseño responsivo

## Composable Incluido

`useQuestionOperations.js` - Composable que maneja toda la lógica de API para optimizar el código y facilitar el mantenimiento.

## Dependencias

- Vue 3 (Composition API)
- Quasar Framework
- Axios para peticiones HTTP
- Store de autenticación (`useAppStore`)

## Estados de Carga

- `loading`: Indica si se están cargando las preguntas
- `saving`: Indica si se están guardando los cambios

## Notificaciones

El componente muestra notificaciones automáticas para:

- Éxito al guardar
- Errores en operaciones
- Confirmaciones de eliminación

## Personalización

El componente está diseñado para ser fácil de personalizar:

- Estilos CSS modulares
- Lógica separada en composable
- Props configurables
- Validaciones extensibles
