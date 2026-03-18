<template>
  <footer class="aurora-footer">
    <div class="footer-glow"></div>
    <div class="container">
      <div class="row gy-5 py-5">
        <div class="col-lg-4">
          <div class="footer-brand">
            <img src="../assets/logopanaderia.png" alt="IconoPanaderia" class="footer-icon">
            <div>
              <div class="footer-brand-name">Holly Desserts</div>
              <div class="footer-brand-tagline">Panadería Artesanal</div>
            </div>
          </div>
          <p class="footer-desc mt-3">
            Desde 1987, horneamos con amor cada pieza de pan. Ingredientes
            naturales, recetas de familia y el calor del horno.
          </p>
          <div class="footer-social mt-3 d-flex gap-3">
            <a href="#" class="social-btn" aria-label="Instagram">📸</a>
            <a href="#" class="social-btn" aria-label="Facebook">👍</a>
            <a href="#" class="social-btn" aria-label="WhatsApp">💬</a>
          </div>
        </div>

        <div class="col-6 col-lg-2 offset-lg-1">
          <h6 class="footer-heading">Navegar</h6>
          <ul class="footer-links">
            <li v-for="link in navLinks" :key="link.to">
              <RouterLink :to="link.to">{{ link.label }}</RouterLink>
            </li>
          </ul>
        </div>

        <div class="col-6 col-lg-2">
          <h6 class="footer-heading">Horarios</h6>
          <ul class="footer-links">
            <li v-for="h in horarios" :key="h.dias">
              <span style="color:rgba(255,240,210,0.5)">{{ h.dias }}</span><br />
              <strong style="color:var(--color-gold)">{{ h.horas }}</strong>
            </li>
          </ul>
        </div>

        <div class="col-lg-3">
          <h6 class="footer-heading">Encuéntranos</h6>
          <ul class="footer-links">
            <li>📍 P35G+JW3, Chunchi, Ecuador</li>
            <li>📞 +593 99 123 4567</li>
            <li>✉️ hollydessert@gmail.com</li>
            <!-- Botón de Google Maps en el footer -->
            <li class="footer-map-link">
              <a 
                :href="googleMapsUrl" 
                target="_blank" 
                rel="noopener noreferrer"
                class="map-link-footer"
              >
                🗺️ Ver en Google Maps →
              </a>
            </li>
          </ul>
        </div>
      </div>

      <hr class="footer-divider" />

      <div class="footer-bottom d-flex flex-wrap justify-content-between align-items-center py-3 gap-2">
        <p class="mb-0" style="color:rgba(255,240,210,0.4);font-size:0.78rem">
          © {{ currentYear }} Holly Dessert Panadería, Pasteleria y Reposteria. Todos los derechos reservados.
        </p>
        <p class="mb-0" style="color:rgba(255,240,210,0.4);font-size:0.78rem">
          Hecho con ❤️ y harina
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
const currentYear = new Date().getFullYear()

// URL de Google Maps
const googleMapsUrl = 'https://maps.app.goo.gl/SkYCiXMd9ndMKZho8'

const navLinks = [
  { to: '/',          label: 'Inicio'    },
  { to: '/productos', label: 'Productos' },
  { to: '/nosotros',  label: 'Nosotros'  },
  { to: '/contacto',  label: 'Contacto'  }
]
const horarios = [
  { dias: 'Lun – Vie', horas: '5:30 – 20:00' },
  { dias: 'Sábados',   horas: '5:30 – 18:00' },
  { dias: 'Domingos',  horas: '7:00 – 13:00' }
]
</script>

<style scoped>
.aurora-footer {
  background: #0a0400;
  position: relative;
  overflow: hidden;
  border-top: 1px solid rgba(255,200,100,0.1);
}
.footer-glow {
  position: absolute;
  bottom: 0; left: 50%;
  transform: translateX(-50%);
  width: 600px; height: 200px;
  background: radial-gradient(ellipse at center, rgba(255,180,60,0.08), transparent 70%);
  pointer-events: none;
}
.footer-brand { display: flex; align-items: center; gap: 0.7rem; }
.footer-icon {  display: inline-block;height: 50px; width: auto; object-fit: contain; }
.footer-brand-name {
  font-family: var(--font-display);
  font-size: 1.5rem;
  color: var(--color-gold);
}
.footer-brand-tagline {
  font-size: 0.6rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--color-cream);
  opacity: 0.5;
}
.footer-desc {
  color: rgba(255,240,210,0.55);
  font-size: 0.85rem;
  line-height: 1.7;
  max-width: 300px;
}
.social-btn {
  font-size: 1.2rem;
  text-decoration: none;
  opacity: 0.65;
  transition: opacity 0.2s, transform 0.2s;
  display: inline-block;
}
.social-btn:hover { opacity: 1; transform: translateY(-2px); }
.footer-heading {
  font-size: 0.65rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--color-gold);
  margin-bottom: 1.1rem;
  font-weight: 600;
}
.footer-links {
  list-style: none;
  padding: 0; margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}
.footer-links li,
.footer-links a {
  font-size: 0.83rem;
  color: rgba(255,240,210,0.55);
  text-decoration: none;
  transition: color 0.2s;
  line-height: 1.5;
}
.footer-links a:hover { color: var(--color-gold); }
.footer-divider { border-color: rgba(255,200,100,0.1); margin: 0; }

/* Estilo para el enlace de Google Maps en el footer */
.footer-map-link {
  margin-top: 0.5rem;
}
.map-link-footer {
  display: inline-block;
  color: var(--color-gold) !important;
  font-weight: 500;
  padding: 0.3rem 0;
  border-bottom: 1px dashed rgba(245,184,48,0.3);
  transition: all 0.2s ease;
}
.map-link-footer:hover {
  color: var(--color-cream) !important;
  border-bottom-color: var(--color-gold);
  transform: translateX(5px);
}
</style>