<script setup>
const props = defineProps({
  cart: {
    type: Array,
    required: true
  },
  total: {
    type: Number,
    required: true
  }
})

const emit = defineEmits(['remove-from-cart'])
</script>

<template>
  <div class="card">
    <div class="card-body">
      <ul class="list-group list-group-flush">
        <li v-for="(item, index) in cart" :key="item.id + '-' + index" class="list-group-item d-flex justify-content-between align-items-center">
          <div>
            <span class="fw-semibold">{{ item.name }}</span>
            <small class="text-muted ms-2">${{ Number(item.price).toFixed(2) }}</small>
          </div>
          <button class="btn btn-sm btn-outline-danger" @click="$emit('remove-from-cart', index)">Remove</button>
        </li>
        <li v-if="cart.length === 0" class="list-group-item text-muted">Your cart is empty.</li>
      </ul>
      <div class="d-flex justify-content-end mt-3">
        <strong>Total: ${{ total.toFixed(2) }}</strong>
      </div>
    </div>
  </div>
</template>

<style scoped>
</style>


