<template>
  <div class="nosotros-view">

    <header class="page-header">
      <div class="container">
        <p class="pre-title">Nuestra historia</p>
        <h1>Tres generaciones<br /><span class="text-gold-gradient">de pasión</span></h1>
        <p class="header-desc">Desde 1987, la familia Mendoza ha horneado pan con el mismo amor que heredamos de la abuela Aurora.</p>
      </div>
      <div class="header-glow"></div>
    </header>

    <section class="section-pad">
      <div class="container">
        <div class="row align-items-center g-5">
          <div class="col-lg-6">
            <div class="story-frame">
              <div class="story-emoji-main">🥖</div>
              <div class="story-float e1">🌾</div>
              <div class="story-float e2">🔥</div>
              <div class="story-float e3">❤️</div>
            </div>
          </div>
          <div class="col-lg-6">
            <div class="ornament"><span>Fundación</span></div>
            <h2>El sueño de Aurora</h2>
            <p>Todo comenzó con una mujer, un horno de barro y una receta perfeccionada durante décadas. Aurora Mendoza abrió su panadería con apenas cinco tipos de pan y un sueño: que nadie se quedara sin el aroma del pan recién horneado.</p>
            <p class="text-muted-cream mt-3">Hoy su nieta Carmen continúa el legado, incorporando técnicas europeas sin abandonar la esencia artesanal que nos define.</p>
            <div class="d-flex gap-4 mt-4">
              <div class="mini-stat" v-for="s in miniStats" :key="s.label">
                <div class="mini-stat-value">{{ s.value }}</div>
                <div class="mini-stat-label">{{ s.label }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-pad values-section">
      <div class="container">
        <div class="section-heading">
          <p class="pre-title">Lo que nos mueve</p>
          <h2>Nuestros valores</h2>
        </div>
        <div class="row g-4">
          <div class="col-md-6 col-lg-3" v-for="v in values" :key="v.title">
            <div class="value-card">
              <div class="value-icon">{{ v.icon }}</div>
              <h5>{{ v.title }}</h5>
              <p>{{ v.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="container">
        <div class="section-heading">
          <p class="pre-title">Las personas detrás del pan</p>
          <h2>Nuestro equipo</h2>
        </div>
        <div class="row g-4 justify-content-center">
          <div class="col-sm-6 col-lg-4" v-for="m in team" :key="m.name">
            <div class="team-card">
              <div class="team-avatar">{{ m.emoji }}</div>
              <h5>{{ m.name }}</h5>
              <p class="team-role">{{ m.role }}</p>
              <p class="team-bio">{{ m.bio }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
const miniStats = [
  { value: '1987', label: 'Fundación'   },
  { value: '3ª',   label: 'Generación'  },
  { value: '12',   label: 'Empleados'   }
]
const values = [
  { icon: '🌿', title: 'Natural',     desc: 'Cero conservantes. Solo ingredientes que reconoces.'         },
  { icon: '🤲', title: 'Artesanal',   desc: 'Cada pieza se trabaja a mano, con la atención que merece.'  },
  { icon: '♻️', title: 'Sostenible',  desc: 'Packaging compostable y proveedores locales de confianza.'  },
  { icon: '❤️', title: 'Con amor',    desc: 'Porque el pan que se hace con cariño, alimenta diferente.'  }
]
const team = [
  { emoji: '👩‍🍳', name: 'Carmen Mendoza', role: 'Maestra panadera & fundadora', bio: 'Nieta de Aurora. Estudió en Lyon y volvió a Ecuador con técnicas europeas y corazón local.' },
  { emoji: '👨‍🍳', name: 'José Paredes',   role: 'Chef de bollería',             bio: 'Especialista en masas laminadas. Sus croissants han ganado reconocimiento regional.'       },
  { emoji: '🧑‍🍳', name: 'Lucía Torres',   role: 'Repostera artesanal',          bio: 'Crea los panes dulces y recetas de temporada. Su pan de chocolate es el más vendido.'     }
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
.header-desc { color: rgba(255,240,210,0.5); max-width: 500px; margin: 0 auto; font-size: 0.95rem; }
.story-frame {
  position: relative;
  height: 320px;
  display: flex; align-items: center; justify-content: center;
  background: radial-gradient(circle at center, rgba(245,184,48,0.08), transparent 70%);
  border: 1px solid rgba(255,200,100,0.1);
  border-radius: 2rem;
}
.story-emoji-main {
  font-size: 7rem;
  filter: drop-shadow(0 20px 40px rgba(0,0,0,0.4));
  animation: float 4s ease-in-out infinite;
}
.story-float {
  position: absolute;
  font-size: 2.5rem;
  animation: float 3s ease-in-out infinite;
}
.e1 { top: 15%; left: 12%; animation-delay: 0.5s; }
.e2 { top: 15%; right: 12%; animation-delay: 1s; }
.e3 { bottom: 15%; left: 50%; transform: translateX(-50%); animation-delay: 1.5s; }
@keyframes float {
  0%, 100% { transform: translateY(0);     }
  50%       { transform: translateY(-10px); }
}
h2 { font-size: clamp(1.8rem, 4vw, 2.8rem); color: var(--color-cream); margin-bottom: 1rem; }
p  { color: rgba(255,240,210,0.65); line-height: 1.8; }
.text-muted-cream { color: rgba(255,240,210,0.45) !important; font-size: 0.9rem; }
.mini-stat { text-align: center; }
.mini-stat-value { font-family: var(--font-display); font-size: 1.8rem; color: var(--color-gold); }
.mini-stat-label { font-size: 0.65rem; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(255,240,210,0.4); margin-top: 0.2rem; }
.values-section { background: linear-gradient(180deg, #0d0500, #100600); }
.value-card {
  text-align: center;
  padding: 2rem 1.5rem;
  border: 1px solid rgba(255,200,100,0.08);
  border-radius: 1.25rem;
  background: rgba(255,248,230,0.03);
  height: 100%;
  transition: all 0.3s;
}
.value-card:hover { border-color: rgba(255,200,100,0.25); transform: translateY(-4px); }
.value-icon { font-size: 2.5rem; margin-bottom: 1rem; }
.value-card h5 { color: var(--color-cream); margin-bottom: 0.6rem; }
.value-card p  { font-size: 0.82rem; color: rgba(255,240,210,0.5); margin: 0; }
.team-card {
  text-align: center;
  padding: 2.5rem 1.5rem;
  border: 1px solid rgba(255,200,100,0.1);
  border-radius: 1.5rem;
  background: rgba(255,248,230,0.03);
  transition: all 0.3s;
}
.team-card:hover { border-color: rgba(255,200,100,0.3); transform: translateY(-4px); }
.team-avatar { font-size: 4rem; margin-bottom: 1rem; }
.team-card h5 { color: var(--color-cream); margin-bottom: 0.25rem; }
.team-role { font-size: 0.7rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-gold); margin-bottom: 0.8rem; }
.team-bio  { font-size: 0.82rem; color: rgba(255,240,210,0.5); line-height: 1.7; margin: 0; }
</style>