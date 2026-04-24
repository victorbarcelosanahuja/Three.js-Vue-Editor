//Este archivo se puede borrar porque ya no se usa pero lo dejo para ver como se crea un objeto de cubo. 

import * as THREE from 'three'

export function createFurniture(type) {
  // 1. Creamos el contenedor
  const group = new THREE.Group();

  // 2. Definimos colores simples según el tipo
  let cubeColor = 0xcccccc; // Gris por defecto
  if (type === 'sofa') cubeColor = 0x455A64;      // Azulado
  if (type === 'mesa') cubeColor = 0x5D4037;      // Marrón
  if (type === 'estanteria') cubeColor = 0xFFD54F; // Amarillo
  if (type === 'planta') cubeColor = 0x2E7D32;    // Verde

  // 3. CREAMOS UN SOLO CUBO (Cualquier mueble será un cubo de 1x1x1)
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const material = new THREE.MeshStandardMaterial({ color: cubeColor });
  const cube = new THREE.Mesh(geometry, material);

  // 4. Lo subimos un poco para que no atraviese el suelo
  cube.position.y = 0.5;

  // 5. Lo añadimos al grupo
  group.add(cube);

  // 6. Activamos sombras (recorriendo el grupo)
  group.traverse(child => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });

  return group;
}