<template>
  <nav class="navbar navbar-expand-lg aurora-nav" :class="{ scrolled: isScrolled }">
    <div class="container">
      <RouterLink class="navbar-brand aurora-brand" to="/">
        <img src="../assets/logopanaderia.png" alt="IconoPanaderia" class="brand-icon">


        <span class="brand-text">
          <span class="brand-main">Holly Desserts</span>
          <span class="brand-sub">Panaderia Pastelería y Repostería</span>
        </span>
      </RouterLink>

      <button
        class="navbar-toggler aurora-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#auroraNav"
        aria-controls="auroraNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="toggler-line"></span>
        <span class="toggler-line"></span>
        <span class="toggler-line"></span>
      </button>

      <div class="collapse navbar-collapse" id="auroraNav">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">
          <li class="nav-item" v-for="link in navLinks" :key="link.to">
            <RouterLink class="nav-link aurora-link" :to="link.to" exact-active-class="active-link">
              {{ link.label }}
            </RouterLink>
          </li>
          <li class="nav-item ms-lg-2">
            <RouterLink to="/contacto" class="btn aurora-cta-btn">
              Pedir ahora
            </RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const navLinks = [
  { to: '/',          label: 'Inicio'    },
  { to: '/productos', label: 'Productos' },
  { to: '/nosotros',  label: 'Nosotros'  },
  { to: '/contacto',  label: 'Contacto'  }
]
const handleScroll = () => { isScrolled.value = window.scrollY > 40 }
onMounted(()  => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<style scoped>
.aurora-nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1000;
  padding: 1.1rem 0;
  transition: all 0.4s ease;
  background: transparent;
}
.aurora-nav.scrolled {
  background: rgba(15,6,0,0.92);
  backdrop-filter: blur(16px);
  padding: 0.6rem 0;
  border-bottom: 1px solid rgba(255,200,100,0.12);
}
.aurora-brand {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
}
.brand-icon { display: inline-block;height: 30px; width: auto; object-fit: contain;}
.brand-text { display: flex; flex-direction: column; line-height: 1.1; }
.brand-main {
  font-family: var(--font-display);
  font-size: 1.4rem;
  color: var(--color-gold);
  letter-spacing: 0.02em;
}
.brand-sub {
  font-size: 0.6rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--color-cream);
  opacity: 0.6;
}
.aurora-link {
  color: rgba(255,248,230,0.75) !important;
  font-size: 0.82rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-weight: 500;
  padding: 0.4rem 0.85rem !important;
  position: relative;
  transition: color 0.25s;
}
.aurora-link::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0.85rem; right: 0.85rem;
  height: 1px;
  background: var(--color-gold);
  transform: scaleX(0);
  transition: transform 0.25s;
}
.aurora-link:hover,
.aurora-link.active-link { color: var(--color-gold) !important; }
.aurora-link:hover::after,
.aurora-link.active-link::after { transform: scaleX(1); }
.aurora-cta-btn {
  background: var(--color-gold);
  color: #1a0a00 !important;
  border: none;
  border-radius: 2rem;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 0.55rem 1.3rem;
  transition: all 0.25s;
}
.aurora-cta-btn:hover {
  background: #ffcf4d;
  transform: translateY(-1px);
  box-shadow: 0 8px 24px rgba(255,185,50,0.35);
}
.aurora-toggler {
  border: none;
  background: transparent;
  padding: 0.4rem;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.toggler-line {
  display: block;
  width: 22px; height: 2px;
  background: var(--color-gold);
  border-radius: 2px;
  transition: all 0.3s;
}
</style>