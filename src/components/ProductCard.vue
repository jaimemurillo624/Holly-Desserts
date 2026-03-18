<template>
  <div class="product-card">
    
    <div class="product-img-wrap">
      <img
        :src="product.image"
        :alt="product.name"
        class="product-img"
      />

      <div class="product-badge" v-if="product.badge">
        {{ product.badge }}
      </div>
    </div>

    <div class="product-body">
      <h5 class="product-name">{{ product.name }}</h5>
      <p class="product-desc">{{ product.description }}</p>
    </div>

  </div>
</template>

<script setup>
defineProps({
  product: {
    type: Object,
    required: true
  }
})

defineEmits(['add-to-cart'])
</script>

<style scoped>
.product-card {
  background: rgba(255,248,230,0.04);
  border: 2px solid rgba(255,200,100,0.1);
  border-radius: 1.25rem;
  overflow: hidden;
  transition: all 0.35s cubic-bezier(0.23,1,0.32,1);
  cursor: pointer;
  height: 100%;
}

.product-card:hover {
  transform: translateY(-6px);
  border-color: rgba(255,200,100,0.35);
  box-shadow: 0 20px 50px rgba(0,0,0,0.4);
}

.product-img-wrap {
  position: relative;
  height: 200px;
  background: radial-gradient(circle at center, rgba(255,200,100,0.15), transparent 70%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-img {
  width: auto;
  height: 160px;
  object-fit: contain;
  transition: transform 0.35s;
  filter: drop-shadow(0 10px 25px rgba(0,0,0,0.35));
}

.product-card:hover .product-img {
  transform: scale(1.1) rotate(-3deg);
}

.product-badge {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  background: gold;
  color: #1a0a00;
  font-size: 0.6rem;
  font-weight: 800;
  padding: 0.25rem 0.6rem;
  border-radius: 2rem;
}

.product-body {
  padding: 1.25rem;
}

.product-name {
  color: white;
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
}

.product-desc {
  font-size: 0.8rem;
  color: rgba(255,240,210,0.5);
  margin-bottom: 1rem;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.product-price {
  color: gold;
  font-size: 1.2rem;
}

.product-btn {
  border: 1px solid gold;
  background: transparent;
  color: gold;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  cursor: pointer;
}

.product-btn:hover {
  background: gold;
  color: black;
}
</style>