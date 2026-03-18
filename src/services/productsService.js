import panmasa from '@/assets/panmasamadre.jpg'
import cachitos from '@/assets/Cachitos.jpg'
import empanada from '@/assets/empanada.png'
import panchoco from '@/assets/panchocolate.jpg'
import croissant from '@/assets/croissant.png'
import panqueso from '@/assets/panqueso.png'
import pastel from '@/assets/pastel.png'
import orejitas from '@/assets/orejitas.jpg'

export const PRODUCTS = [
  {
    id: 1,
    name: 'Pan de Masa Madre',
    description: 'Fermentación lenta de 48h, corteza crujiente.',
    price: '$2.50',
    image: panmasa,
    badge: 'Estrella',
    category: 'panes'
  },
  {
    id: 2,
    name: 'Cachitos',
    description: 'Crocante por fuera, suave por dentro.',
    price: '$1.80',
    image: cachitos,
    badge: 'Favorito',
    category: 'bollería'
  },
  {
    id: 3,
    name: 'Empanada Tradicional',
    description: 'Receta auténtica.',
    price: '$1.20',
    image: empanada,
    badge: null,
    category: 'panes'
  },
  {
    id: 4,
    name: 'Pan de Chocolate',
    description: 'Chocolate fino con canela.',
    price: '$2.20',
    image: panchoco,
    badge: 'Nuevo',
    category: 'dulces'
  },
  {
    id: 5,
    name: 'Croissant',
    description: 'Hojaldre crujiente.',
    price: '$1.60',
    image: croissant,
    badge: null,
    category: 'bollería'
  },
  {
    id: 6,
    name: 'Pan de Queso',
    description: 'Suave y delicioso.',
    price: '$2.80',
    image: panqueso,
    badge: null,
    category: 'panes'
  },
  {
    id: 7,
    name: 'Pasteles',
    description: 'Personalizados.',
    price: '$3.50',
    image: pastel,
    badge: 'Artesanal',
    category: 'dulces'
  },
  {
    id: 8,
    name: 'Orejitas',
    description: 'Hojaldre dulce crujiente.',
    price: '$2.00',
    image: orejitas,
    badge: null,
    category: 'dulces'
  }
]

export const CATEGORIES = ['todos', 'panes', 'bollería', 'dulces']

export function getProductsByCategory(category) {
  if (category === 'todos') return PRODUCTS
  return PRODUCTS.filter(p => p.category === category)
}