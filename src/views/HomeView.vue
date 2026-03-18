<template>
  <div class="home-view">

    <!-- HERO -->
    <section class="hero-section">
      <div class="hero-bg">
        <div class="hero-glow hero-glow--1"></div>
        <div class="hero-glow hero-glow--2"></div>
      </div>

      <div class="container">
        <div class="row align-items-center min-vh-100 py-5">
          <div class="col-lg-5 hero-text-col">
            <div class="hero-eyebrow fade-up-delay-1">
              <span>🌾</span>
              <span>Horneado a diario desde 1987</span>
            </div>
            <h1 class="hero-title fade-up-delay-2">
              La Felicidad<br />
              <span class="text-gold-gradient">en cada mordida</span>
            </h1>
            <p class="hero-subtitle fade-up-delay-3">
              Masa madre, ingredientes naturales y el amor de tres generaciones
              de panaderos artesanales en el corazón de Chunchi.
            </p>
            <div class="hero-actions fade-up-delay-3 d-flex flex-wrap gap-3 mt-4">
              <RouterLink to="/productos" class="btn-aurora">Ver productos →</RouterLink>
              <RouterLink to="/nosotros" class="btn-aurora-outline">Nuestra historia</RouterLink>
            </div>
            <div class="hero-stats mt-5 fade-up-delay-3">
              <div class="stat-item" v-for="stat in stats" :key="stat.label">
                <div class="stat-value">{{ stat.value }}</div>
                <div class="stat-label">{{ stat.label }}</div>
              </div>
            </div>
          </div>

          <div class="col-lg-7 hero-3d-col mt-5 mt-lg-0">
            <div class="canvas-container fade-up-delay-2">
              <BakerCanvas />
              <div class="canvas-caption">Panadera Aurora amasando masa fresca — Three.js</div>
            </div>
          </div>
        </div>
      </div>

      <div class="scroll-indicator">
        <div class="scroll-line"></div>
        <span>Descubre más</span>
      </div>
    </section>

    <!-- PRODUCTOS DESTACADOS -->
    <section class="section-pad featured-section">
      <div class="container">
        <div class="section-heading">
          <p class="pre-title">De nuestro horno</p>
          <h2>Favoritos de hoy</h2>
          <p>Selección fresca del día, horneada desde las 5 de la mañana.</p>
        </div>
        <div class="row g-4">
          <div class="col-sm-6 col-lg-3" v-for="product in featuredProducts" :key="product.id">
            <ProductCard :product="product" @add-to-cart="onAddToCart" />
          </div>
        </div>
        <div class="text-center mt-5">
          <RouterLink to="/productos" class="btn-aurora-outline">Ver todos los productos</RouterLink>
        </div>
      </div>
    </section>

    <!-- BANNER -->
    <section class="banner-section">
      <div class="banner-inner">
        <h2>"El pan es el alimento del corazón."</h2>
        <p>Cada pieza lleva horas de dedicación y recetas de generación en generación.</p>
        <RouterLink to="/nosotros" class="btn-aurora mt-3">Conoce nuestra historia</RouterLink>
      </div>
    </section>

    <!-- PROCESO -->
    <section class="section-pad">
      <div class="container">
        <div class="section-heading">
          <p class="pre-title">Cómo lo hacemos</p>
          <h2>Del grano al pan</h2>
          <p>Un proceso honesto, sin aditivos artificiales ni prisas.</p>
        </div>
        <div class="row g-4 justify-content-center">
          <div class="col-sm-6 col-lg-3" v-for="(step, i) in process" :key="step.title">
            <div class="process-card">
              <div class="process-number">0{{ i + 1 }}</div>
              <div class="process-icon">{{ step.icon }}</div>
              <h5>{{ step.title }}</h5>
              <p>{{ step.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- TOAST -->
    <Transition name="toast">
      <div class="cart-toast" v-if="showToast">✅ &nbsp;{{ toastMsg }}</div>
    </Transition>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import BakerCanvas from '@/components/BakerCanvas.vue'
import ProductCard from '@/components/ProductCard.vue'
import { PRODUCTS } from '@/services/productsService.js'

const featuredProducts = PRODUCTS.slice(0, 4)

const stats = [
  { value: '37+',  label: 'Años de tradición'       },
  { value: '200+', label: 'Panes por día'            },
  { value: '100%', label: 'Ingredientes naturales'   }
]

const process = [
  { icon: '🌾', title: 'Selección',    desc: 'Elegimos harinas orgánicas y semillas de primera calidad.'         },
  { icon: '💧', title: 'Hidratación',  desc: 'Agua filtrada y tiempos precisos de hidratación para cada masa.'  },
  { icon: '⏳', title: 'Fermentación', desc: 'Hasta 48 horas de fermentación lenta para un sabor único.'        },
  { icon: '🔥', title: 'Horneado',     desc: 'Un horno a temperatura perfecta para la corteza ideal.'      }
]

const showToast = ref(false)
const toastMsg  = ref('')

function onAddToCart(product) {
  toastMsg.value  = `${product.name} agregado`
  showToast.value = true
  setTimeout(() => { showToast.value = false }, 2500)
}
</script>

<style scoped>
.hero-section {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
}
.hero-bg { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.hero-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
}
.hero-glow--1 {
  width: 700px; height: 700px;
  background: radial-gradient(circle, rgba(245,184,48,0.12) 0%, transparent 70%);
  right: -10%; top: 0%;
}
.hero-glow--2 {
  width: 400px; height: 400px;
  background: radial-gradient(circle, rgba(255,140,40,0.08) 0%, transparent 70%);
  left: 5%; bottom: 10%;
}
.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.72rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--color-gold);
  border: 1px solid rgba(245,184,48,0.25);
  padding: 0.4rem 1rem;
  border-radius: 2rem;
  margin-bottom: 1.5rem;
}
.hero-title {
  font-size: clamp(2.5rem, 7vw, 4.5rem);
  line-height: 1.05;
  color: var(--color-cream);
  margin-bottom: 1.2rem;
}
.hero-subtitle {
  color: rgba(255,240,210,0.6);
  font-size: 1rem;
  line-height: 1.8;
  max-width: 400px;
}
.hero-stats {
  display: flex;
  gap: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(255,200,100,0.12);
}
.stat-value {
  font-family: var(--font-display);
  font-size: 1.6rem;
  color: var(--color-gold);
  line-height: 1;
}
.stat-label {
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  color: rgba(255,240,210,0.45);
  text-transform: uppercase;
  margin-top: 0.25rem;
}
.canvas-caption {
  text-align: center;
  font-size: 0.68rem;
  letter-spacing: 0.1em;
  color: rgba(255,240,210,0.3);
  margin-top: 0.75rem;
  text-transform: uppercase;
}
.scroll-indicator {
  position: absolute;
  bottom: 2rem; left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  opacity: 0.4;
}
.scroll-line {
  width: 1px; height: 40px;
  background: linear-gradient(to bottom, transparent, var(--color-gold));
  animation: scrollPulse 2s ease-in-out infinite;
}
@keyframes scrollPulse {
  0%, 100% { opacity: 0.4; transform: scaleY(1);   }
  50%       { opacity: 1;   transform: scaleY(1.3); }
}
.scroll-indicator span {
  font-size: 0.6rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--color-gold);
}
.featured-section {
  background: linear-gradient(180deg, #0d0500 0%, #100600 100%);
}
.banner-inner {
  background: linear-gradient(135deg, #1c0900 0%, #2a1200 40%, #1c0900 100%);
  border-top: 1px solid rgba(255,200,100,0.1);
  border-bottom: 1px solid rgba(255,200,100,0.1);
  padding: 5rem 2rem;
  text-align: center;
}
.banner-inner h2 {
  font-size: clamp(1.6rem, 4vw, 2.8rem);
  color: var(--color-cream);
  font-style: italic;
}
.banner-inner p {
  color: rgba(255,240,210,0.55);
  max-width: 500px;
  margin: 1rem auto 0;
}
.process-card {
  text-align: center;
  padding: 2rem 1.5rem;
  border: 1px solid rgba(255,200,100,0.08);
  border-radius: 1.25rem;
  background: rgba(255,248,230,0.03);
  transition: all 0.3s;
  height: 100%;
}
.process-card:hover {
  border-color: rgba(255,200,100,0.25);
  transform: translateY(-4px);
}
.process-number {
  font-family: var(--font-display);
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  color: rgba(245,184,48,0.4);
  margin-bottom: 1rem;
}
.process-icon { font-size: 2.5rem; margin-bottom: 1rem; }
.process-card h5 { color: var(--color-cream); margin-bottom: 0.6rem; font-size: 1rem; }
.process-card p  { color: rgba(255,240,210,0.5); font-size: 0.82rem; line-height: 1.7; margin: 0; }
.cart-toast {
  position: fixed;
  bottom: 2rem; right: 2rem;
  background: rgba(20,10,0,0.92);
  border: 1px solid rgba(245,184,48,0.4);
  color: var(--color-cream);
  padding: 0.8rem 1.5rem;
  border-radius: 2rem;
  font-size: 0.85rem;
  backdrop-filter: blur(12px);
  z-index: 9999;
  box-shadow: 0 8px 32px rgba(0,0,0,0.5);
}
.toast-enter-active, .toast-leave-active { transition: all 0.4s cubic-bezier(0.23,1,0.32,1); }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateY(20px) scale(0.95); }
</style>