<template>
  <div class="contacto-view">

    <header class="page-header">
      <div class="container">
        <p class="pre-title">Estamos aquí</p>
        <h1>Contáctanos</h1>
        <p class="header-desc">¿Tienes un pedido especial o una pregunta? Escríbenos.</p>
      </div>
      <div class="header-glow"></div>
    </header>

    <section class="section-pad">
      <div class="container">
        <div class="row g-5 justify-content-center">

          <!-- Formulario -->
          <div class="col-lg-7">
            <div class="form-card">
              <h3 class="mb-4">Envíanos un mensaje</h3>
              <form @submit.prevent="handleSubmit" novalidate>
                <div class="row g-3">
                  <div class="col-sm-6">
                    <label class="form-label-aurora">Nombre *</label>
                    <input v-model="form.name"    type="text"  class="input-aurora" placeholder="Tu nombre"       required />
                  </div>
                  <div class="col-sm-6">
                    <label class="form-label-aurora">Email *</label>
                    <input v-model="form.email"   type="email" class="input-aurora" placeholder="tu@email.com"    required />
                  </div>
                  <div class="col-12">
                    <label class="form-label-aurora">Teléfono</label>
                    <input v-model="form.phone"   type="tel"   class="input-aurora" placeholder="+593 99 000 0000" />
                  </div>
                  <div class="col-12">
                    <label class="form-label-aurora">Asunto *</label>
                    <select v-model="form.subject" class="input-aurora">
                      <option value="" disabled>Selecciona un asunto</option>
                      <option value="pedido">Pedido personalizado</option>
                      <option value="evento">Evento o celebración</option>
                      <option value="mayorista">Venta mayorista</option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>
                  <div class="col-12">
                    <label class="form-label-aurora">Mensaje *</label>
                    <textarea v-model="form.message" class="input-aurora" rows="5" placeholder="Cuéntanos en qué podemos ayudarte..." required></textarea>
                  </div>
                  <div class="col-12 mt-2">
                    <button type="submit" class="btn-aurora w-100" :disabled="sending">
                      <span v-if="!sending">Enviar mensaje →</span>
                      <span v-else>Enviando…</span>
                    </button>
                  </div>
                </div>
              </form>

              <Transition name="fade">
                <div class="success-banner mt-4" v-if="sent">
                  <span>🎉</span>
                  <div>
                    <strong>¡Mensaje enviado!</strong>
                    <p>Te responderemos en menos de 24 horas.</p>
                  </div>
                </div>
              </Transition>
            </div>
          </div>

          <!-- Info -->
          <div class="col-lg-4">
            <div class="info-stack">
              <div class="info-item" v-for="info in contactInfo" :key="info.label">
                <div class="info-icon">{{ info.icon }}</div>
                <div>
                  <div class="info-label">{{ info.label }}</div>
                  <div class="info-value">{{ info.value }}</div>
                </div>
              </div>

              <!-- Botón de Google Maps con enlace específico -->
              <a 
                :href="googleMapsUrl" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="info-item map-button"
              >
                <div class="info-icon">🗺️</div>
                <div>
                  <div class="info-label">Cómo llegar</div>
                  <div class="info-value map-link">Ver en Google Maps →</div>
                </div>
              </a>

              <div class="hours-card mt-3">
                <h6 class="hours-title">Horario de atención</h6>
                <div class="hours-row" v-for="h in hours" :key="h.days">
                  <span>{{ h.days }}</span>
                  <span class="hours-time">{{ h.time }}</span>
                </div>
              </div>

              <div class="hours-card mt-3">
                <h6 class="hours-title">Síguenos</h6>
                <div class="d-flex gap-3 mt-2">
                  <a href="#" class="social-pill">📸 Instagram</a>
                  <a href="#" class="social-pill">💬 WhatsApp</a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const form = reactive({ name: '', email: '', phone: '', subject: '', message: '' })
const sending = ref(false)
const sent    = ref(false)

// URL de Google Maps
const googleMapsUrl = 'https://maps.app.goo.gl/SkYCiXMd9ndMKZho8'

async function handleSubmit() {
  sending.value = true
  await new Promise(r => setTimeout(r, 1500))
  sending.value = false
  sent.value    = true
  Object.assign(form, { name: '', email: '', phone: '', subject: '', message: '' })
}

const contactInfo = [
  { icon: '📍', label: 'Dirección', value: 'P35G+JW3, Chunchi, Ecuador' },
  { icon: '📞', label: 'Teléfono',  value: '+593 99 123 4567'                       },
  { icon: '✉️', label: 'Email',     value: 'hollydessert@gmail.com'                      }
]
const hours = [
  { days: 'Lunes – Viernes', time: '5:30 – 20:00' },
  { days: 'Sábados',         time: '5:30 – 18:00' },
  { days: 'Domingos',        time: '7:00 – 13:00' }
]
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
}
.header-desc { color: rgba(255,240,210,0.5); max-width: 480px; margin: 0 auto; font-size: 0.95rem; }
.form-card {
  background: rgba(255,248,230,0.03);
  border: 1px solid rgba(255,200,100,0.1);
  border-radius: 1.5rem;
  padding: 2.5rem;
}
.form-card h3 { color: var(--color-cream); font-size: 1.4rem; }
.form-label-aurora {
  font-size: 0.7rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: rgba(255,240,210,0.5);
  margin-bottom: 0.4rem;
  display: block;
}
.input-aurora {
  width: 100%;
  background: rgba(255,248,230,0.05);
  border: 1px solid rgba(255,200,100,0.15);
  border-radius: 0.75rem;
  color: var(--color-cream);
  font-family: var(--font-body);
  font-size: 0.9rem;
  padding: 0.75rem 1rem;
  outline: none;
  transition: border-color 0.25s;
  appearance: none;
}
.input-aurora::placeholder { color: rgba(255,240,210,0.25); }
.input-aurora:focus {
  border-color: rgba(245,184,48,0.5);
  background: rgba(255,248,230,0.07);
}
.input-aurora option { background: #1c0900; color: var(--color-cream); }
.success-banner {
  background: rgba(70,200,90,0.08);
  border: 1px solid rgba(70,200,90,0.25);
  border-radius: 0.75rem;
  padding: 1rem 1.25rem;
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
}
.success-banner span    { font-size: 1.5rem; }
.success-banner strong  { color: var(--color-cream); display: block; }
.success-banner p       { color: rgba(255,240,210,0.55); margin: 0.2rem 0 0; font-size: 0.82rem; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.4s; }
.fade-enter-from, .fade-leave-to       { opacity: 0; }
.info-stack { display: flex; flex-direction: column; gap: 0.5rem; }
.info-item {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  padding: 1rem;
  border: 1px solid rgba(255,200,100,0.08);
  border-radius: 0.75rem;
  background: rgba(255,248,230,0.03);
  transition: all 0.25s ease;
}
.info-item:not(.map-button):hover {
  border-color: rgba(255,200,100,0.2);
  background: rgba(255,248,230,0.05);
}
.map-button {
  cursor: pointer;
  border-color: rgba(245,184,48,0.15);
  background: rgba(245,184,48,0.03);
  text-decoration: none;
  color: inherit;
  display: flex;
}
.map-button:hover {
  border-color: var(--color-gold);
  background: rgba(245,184,48,0.08);
  transform: translateY(-2px);
}
.map-link {
  color: var(--color-gold);
  font-weight: 500;
}
.info-icon  { font-size: 1.3rem; }
.info-label { font-size: 0.65rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-gold); margin-bottom: 0.2rem; }
.info-value { font-size: 0.85rem; color: rgba(255,240,210,0.7); line-height: 1.5; }
.hours-card {
  background: rgba(255,248,230,0.03);
  border: 1px solid rgba(255,200,100,0.08);
  border-radius: 0.75rem;
  padding: 1.25rem;
}
.hours-title { font-size: 0.65rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--color-gold); margin-bottom: 1rem; }
.hours-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.82rem;
  color: rgba(255,240,210,0.6);
  padding: 0.35rem 0;
  border-bottom: 1px solid rgba(255,200,100,0.06);
}
.hours-row:last-child { border-bottom: none; }
.hours-time { color: var(--color-gold); }
.social-pill {
  display: inline-block;
  background: rgba(255,248,230,0.05);
  border: 1px solid rgba(255,200,100,0.15);
  color: rgba(255,240,210,0.7);
  font-size: 0.78rem;
  padding: 0.4rem 0.9rem;
  border-radius: 2rem;
  text-decoration: none;
  transition: all 0.25s;
}
.social-pill:hover { border-color: var(--color-gold); color: var(--color-gold); }
</style>