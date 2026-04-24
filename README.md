# Interior Design Editor: Vue 3 + Three.js + Pinia

![Vista previa del programa](./public/imagen/imagen_programa.png)

## Descripción
Este proyecto es un **Editor de Diseño de Interiores 3D** interactivo desarrollado para la asignatura de Desarrollo Web en Entorno Cliente (DAW). La aplicación permite a los usuarios arrastrar muebles desde un catálogo (UI) hacia una habitación tridimensional (Canvas), permitiendo la rotación y eliminación de objetos en tiempo real.

Se centra en la integración de la API **WebGL** mediante la librería **Three.js** dentro del ecosistema reactivo de **Vue 3**, utilizando **Pinia** para la gestión del estado global.

---

## Tecnologías Utilizadas
* **Vue 3 (Composition API):** Gestión de la interfaz, componentes y ciclo de vida.
* **Three.js:** Motor de renderizado 3D, geometrías y materiales.
* **Pinia:** Almacén de datos global para el catálogo y la selección de muebles.
* **Vite:** Herramienta de construcción y servidor de desarrollo ultra rápido.
* **HTML5 Drag & Drop:** Sistema nativo para la interacción entre el menú y el espacio 3D.

---

## Características Principales
1.  **Renderizado 60 FPS:** Bucle de animación optimizado mediante `requestAnimationFrame`.
2.  **Sistema de Raycasting:** Traducción de coordenadas 2D (pantalla) a coordenadas 3D (mundo) para el posicionado preciso de objetos.
3.  **Iluminación y Sombras:** Implementación de `AmbientLight` y `DirectionalLight` con mapas de sombras.
4.  **Carga de Modelos Externos:** Importación de activos en formato `.gltf` mediante `GLTFLoader`.
5.  **Interacción de Teclado:** Rotación de objetos seleccionados (Tecla R) y eliminación (Tecla Suprimir/Backspace).

---

## Estructura del Proyecto
* **`/src/components`**: HUD, Sidebar (catálogo) y contenedor del Canvas.
* **`/src/composables`**: Lógica encapsulada de Three.js (`useInteriorEditor.js`).
* **`/src/stores`**: Stores de Pinia para el estado de la aplicación.
* **`/public/imagen`**: Capturas de pantalla y recursos visuales del proyecto.

---

## Instalación y Ejecución

1. **Instalar dependencias:**
   ```bash
   npm install