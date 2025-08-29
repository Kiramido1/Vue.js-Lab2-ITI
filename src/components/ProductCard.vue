<script setup>
import { computed } from 'vue'
const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

defineEmits(['add-to-cart'])

const stockClass = computed(() => {
  if (!props.product.inStock) return 'out-of-stock'
  // Example of limited stock condition: price < 50 to demonstrate else-if
  if (props.product.inStock && props.product.price < 50) return 'limited-stock'
  return 'in-stock'
})
</script>

<template>
  <div class="card h-100">
    <img class="card-img-top" :src="product.image" :alt="product.name" />
    <div class="card-body d-flex flex-column">
      <h5 class="card-title" :class="[{ 'out-of-stock': !product.inStock }, stockClass]">{{ product.name }}</h5>
      <p class="card-text mb-1">Price: ${{ Number(product.price).toFixed(2) }}</p>
      <p class="card-text" :class="stockClass">
        <span v-if="!product.inStock">Out of stock</span>
        <span v-else-if="product.price < 50">Limited stock</span>
        <span v-else>In stock</span>
      </p>
      <p class="card-text" v-text="product.description"></p>
      <div class="mt-auto">
        <button class="btn btn-primary w-100" :disabled="!product.inStock" @click="$emit('add-to-cart', product)">Add to Cart</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.out-of-stock { color: grey; }
.in-stock { color: green; }
.limited-stock { color: orange; }
</style>


