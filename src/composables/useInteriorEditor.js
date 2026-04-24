import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'

export function useInteriorEditor(canvasRef) {
  let scene, camera, renderer, controls, animationId = null, selectedFurniture = null
  const furnitureEntities = [], loader = new GLTFLoader(), raycaster = new THREE.Raycaster(), mouse = new THREE.Vector2()

  function initThree() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf5f5f5);

    const w = canvasRef.value.clientWidth, h = canvasRef.value.clientHeight;
    camera = new THREE.PerspectiveCamera(70, w / h, 0.1, 1000);
    camera.position.set(25, 25, 25);
    camera.lookAt(0, 0, 0);

    renderer = new THREE.WebGLRenderer({ canvas: canvasRef.value, antialias: true });
    renderer.setSize(w, h, false);
    renderer.shadowMap.enabled = true;

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    // --- ESCENARIO (Simplificado) ---
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 });
    
    // Suelo
    const floor = new THREE.Mesh(new THREE.BoxGeometry(30, 0.2, 30), whiteMat);
    floor.name = "floor";
    floor.receiveShadow = true;
    scene.add(floor);

    // Paredes (Ahorro: creamos una función pequeña para no repetir backWall y sideWall)
    const createWall = (w, h, d, x, y, z) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), whiteMat);
      wall.position.set(x, y, z);
      wall.receiveShadow = true;
      scene.add(wall);
    };
    createWall(30, 10, 0.1, 0, 5, -15); // Pared fondo
    createWall(0.1, 10, 30, -15, 5, 0); // Pared lateral

    // Luces (Agrupadas)
    scene.add(new THREE.AmbientLight(0xffffff, 1.5)); //Color blanco si no queda feo
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(7, 12, 7);
    dirLight.castShadow = true; //Sin esto no hay ni una sombra 
    scene.add(dirLight);

    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKeyDown);
  }

  function addFurniture(type, clientX, clientY) {
    const rect = canvasRef.value.getBoundingClientRect();
    mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    
    raycaster.setFromCamera(mouse, camera);
    const floorIntersect = raycaster.intersectObjects(scene.children, true).find(i => i.object.name === "floor");
    
    if (floorIntersect) {
      const models = {
        'pato': '/models/pato/rubber_duck_toy_4k.gltf',
        'canon': '/models/canon/cannon_01_4k.gltf',
        'caution': '/models/caution_signal/WetFloorSign_01_4k.gltf',
        'armario': '/models/armario/wooden_display_shelves_01_4k.gltf',
      };

      loader.load(models[type], (gltf) => {
        const model = gltf.scene;
        model.position.copy(floorIntersect.point);
        model.scale.set(5, 5, 5);
        model.traverse(n => { if (n.isMesh) { n.castShadow = n.receiveShadow = true; } });
        scene.add(model);
        furnitureEntities.push(model);
        selectObject(model);
      });
    }
  }

  function selectObject(obj) {
    const setEmissive = (mueble, color) => mueble?.traverse(c => { if (c.isMesh) c.material.emissive.setHex(color); });
    setEmissive(selectedFurniture, 0x000000); // Apagar anterior
    selectedFurniture = obj;
    setEmissive(selectedFurniture, 0x111111); // Encender nuevo
  }

  function onKeyDown(e) {
    if (!selectedFurniture) return;
    if (e.code === 'KeyR') selectedFurniture.rotation.y += Math.PI / 2;
    if (e.code === 'Delete' || e.code === 'Backspace') {
      scene.remove(selectedFurniture);
      furnitureEntities.splice(furnitureEntities.indexOf(selectedFurniture), 1);
      selectedFurniture = null;
    }
  }

  function animate() {
    animationId = requestAnimationFrame(animate);
    if (controls) controls.update();
    renderer.render(scene, camera);
  }

  function onResize() {
    const w = canvasRef.value.clientWidth, h = canvasRef.value.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }

  const restart = () => { furnitureEntities.forEach(f => scene.remove(f)); furnitureEntities.length = 0; selectedFurniture = null; };
  const start = () => { initThree(); setTimeout(onResize, 50); animate(); }; //el animate hace que se vea el objeto 60 veces por segundo. 
  const stop = () => { cancelAnimationFrame(animationId); window.removeEventListener('resize', onResize); window.removeEventListener('keydown', onKeyDown); renderer?.dispose(); };

  return { start, stop, restart, addFurniture };
}