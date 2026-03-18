<template>
  <div class="baker-canvas-wrapper" ref="wrapperRef">
    <canvas ref="canvasRef" class="baker-canvas" />
    <div class="canvas-overlay">
      <span class="overlay-badge">Escena 3D en vivo ✨</span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { initScene, disposeScene } from '@/three/bakerScene.js'

const canvasRef = ref(null)
const wrapperRef = ref(null)

onMounted(() => {
  if (canvasRef.value) initScene(canvasRef.value)
})

onBeforeUnmount(() => {
  disposeScene()
})
</script>

<style scoped>
.baker-canvas-wrapper {
  position: relative;
  width: 100%;
  height: 520px;
  border-radius: 1.5rem;
  overflow: hidden;
  box-shadow:
    0 0 0 1px rgba(255,200,100,0.15),
    0 40px 80px rgba(0,0,0,0.6),
    0 0 80px rgba(255,160,60,0.12);
}
.baker-canvas {
  width: 100%;
  height: 100%;
  display: block;
}
.canvas-overlay {
  position: absolute;
  bottom: 1rem;
  right: 1rem;
  pointer-events: none;
}
.overlay-badge {
  background: rgba(255,200,100,0.12);
  border: 1px solid rgba(255,200,100,0.3);
  color: rgba(255,220,150,0.9);
  font-size: 0.7rem;
  letter-spacing: 0.05em;
  padding: 0.3rem 0.7rem;
  border-radius: 2rem;
  font-family: 'Courier New', monospace;
  backdrop-filter: blur(8px);
}
</style>