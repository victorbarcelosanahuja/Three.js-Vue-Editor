<template>
  <div class="app-container">
    <header class="header">
      <h2>Diseñador de Interiores DAW</h2>
      <button @click="handleRestart" class="btn-clear">Limpiar Todo</button>
    </header>

    <div class="main-layout">
      <aside class="sidebar">
        <h3>Muebles</h3>
        <div 
          v-for="item in menuItems" 
          :key="item.type"
          class="drag-item"
          draggable="true"
          @dragstart="onDragStart($event, item.type)"
        >
          {{ item.name }}
        </div>
      </aside>

      <canvas 
        ref="canvas" 
        class="editor-canvas"
        @dragover.prevent 
        @drop="onDrop" 
      ></canvas>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useInteriorEditor } from './composables/useInteriorEditor'

const canvas = ref(null)
const menuItems = [
  { name: 'Pato de Goma', type: 'pato' },
  { name: 'Cañón Antiguo', type: 'canon' },
  { name: 'Señal de Peligro', type: 'caution' },
  { name: 'Armario de Madera', type: 'armario' }

]

// Importamos la lógica (la crearemos en el siguiente paso)
const { start, stop, restart, addFurniture } = useInteriorEditor(canvas)

onMounted(() => start())
onBeforeUnmount(() => stop())

const onDragStart = (event, type) => {
  event.dataTransfer.setData('furnitureType', type)
}

const onDrop = (event) => {
  const type = event.dataTransfer.getData('furnitureType')
  // Pasamos las coordenadas del ratón para que el Raycaster sepa dónde ponerlo
  addFurniture(type, event.clientX, event.clientY)
}

const handleRestart = () => {
  if(confirm("¿Seguro que quieres vaciar la habitación?")) {
    restart()
  }
}
</script>

<style scoped>
/* Estilos básicos para organizar la vista */
.app-container { display: flex; flex-direction: column; height: 100vh; font-family: sans-serif; }
.header { height: 60px; background: #333; color: white; display: flex; justify-content: space-between; align-items: center; padding: 0 20px; }
/* App.vue */
.main-layout {
  display: flex;
  flex: 1;
  height: calc(100vh - 60px);
}


.btn-clear { padding: 8px 16px; cursor: pointer; background: #e74c3c; color: white; border: none; border-radius: 4px; }

/* App.vue - Actualización de estilos */
.sidebar {
  width: 250px;
  background: #2c3e50; /* Color oscuro más profesional */
  color: white;
  padding: 20px;
  box-shadow: 2px 0 5px rgba(0,0,0,0.1);
}

.drag-item { 
  padding: 15px; 
  background: #34495e; 
  color: white;
  border: 1px solid #455a64; 
  margin-bottom: 12px; 
  cursor: grab; 
  transition: transform 0.2s, background 0.2s;
}

.drag-item:hover {
  background: #41b883; /* Verde Vue */
  transform: scale(1.02);
}

.editor-canvas {
  flex: 1;
  width: 100%;
  height: 100%;
  display: block;
  background: #1a1a1a; /* Fondo oscuro para que resalte la habitación */
}
</style>