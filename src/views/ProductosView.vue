<template>
  <div class="productos-view">

    <header class="page-header">
      <div class="container">
        <p class="pre-title">Nuestra selección</p>
        <h1>Productos<br /><span class="text-gold-gradient">artesanales</span></h1>
        <p class="header-desc">Horneamos más de 200 piezas diarias. Todos con ingredientes naturales y sin conservantes.</p>
      </div>
      <div class="header-glow"></div>
    </header>

    <section class="filter-section py-4">
      <div class="container">
        <div class="d-flex flex-wrap gap-2 justify-content-center">
          <button
            v-for="cat in CATEGORIES"
            :key="cat"
            class="filter-btn"
            :class="{ active: activeCategory === cat }"
            @click="activeCategory = cat"
          >
            {{ cat.charAt(0).toUpperCase() + cat.slice(1) }}
          </button>
        </div>
      </div>
    </section>

    <section class="section-pad pt-3">
      <div class="container">
        <Transition name="fade" mode="out-in">
          <div class="row g-4" :key="activeCategory">
            <div class="col-sm-6 col-lg-3" v-for="product in filteredProducts" :key="product.id">
              <ProductCard :product="product" @add-to-cart="onAddToCart" />
            </div>
          </div>
        </Transition>
      </div>
    </section>

    <section class="cta-banner py-5">
      <div class="container text-center">
        <h3>¿Buscas algo especial?</h3>
        <p>Hacemos pedidos personalizados para eventos, bodas y celebraciones.</p>
        <RouterLink to="/contacto" class="btn-aurora mt-3">Escríbenos →</RouterLink>
      </div>
    </section>

    <Transition name="toast">
      <div class="cart-toast" v-if="showToast">✅ &nbsp;{{ toastMsg }}</div>
    </Transition>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import ProductCard from '@/components/ProductCard.vue'
import { CATEGORIES, getProductsByCategory } from '@/services/productsService.js'

const activeCategory  = ref('todos')
const filteredProducts = computed(() => getProductsByCategory(activeCategory.value))
const showToast = ref(false)
const toastMsg  = ref('')

function onAddToCart(product) {
  toastMsg.value  = `${product.name} agregado`
  showToast.value = true
  setTimeout(() => { showToast.value = false }, 2500)
}
</script>

<style scoped>
.page-header {
  position: relative;
  padding: 9rem 0 5rem;
  text-align: center;
  overflow: hidden;
  border-bottom: 1px solid rgba(255,200,100,0.08);
}
.header-glow {
  position: absolute;
  bottom: -50%; left: 50%;
  transform: translateX(-50%);
  width: 600px; height: 300px;
  background: radial-gradient(ellipse, rgba(245,184,48,0.1), transparent 70%);
  pointer-events: none;
}
.pre-title {
  font-size: 0.65rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--color-gold);
  margin-bottom: 0.75rem;
}
.page-header h1 {
  font-size: clamp(2.5rem, 6vw, 4rem);
  color: var(--color-cream);
  margin-bottom: 1rem;
  line-height: 1.1;
}
.header-desc {
  color: rgba(255,240,210,0.5);
  max-width: 480px;
  margin: 0 auto;
  font-size: 0.95rem;
}
.filter-btn {
  background: transparent;
  border: 1px solid rgba(255,200,100,0.2);
  color: rgba(255,240,210,0.6);
  border-radius: 2rem;
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 0.4rem 1.2rem;
  cursor: pointer;
  transition: all 0.25s;
  font-family: var(--font-body);
}
.filter-btn:hover,
.filter-btn.active {
  background: var(--color-gold);
  color: #1a0a00;
  border-color: var(--color-gold);
}
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s, transform 0.25s; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: translateY(12px); }
.cta-banner {
  background: linear-gradient(135deg, #1c0900, #2a1200, #1c0900);
  border-top: 1px solid rgba(255,200,100,0.1);
  text-align: center;
}
.cta-banner h3 { color: var(--color-cream); font-size: 1.8rem; }
.cta-banner p  { color: rgba(255,240,210,0.5); font-size: 0.95rem; }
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
}
.toast-enter-active, .toast-leave-active { transition: all 0.4s cubic-bezier(0.23,1,0.32,1); }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateY(20px) scale(0.95); }
</style>