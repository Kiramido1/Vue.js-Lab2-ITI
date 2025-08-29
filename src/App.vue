<script setup>
import { ref, computed } from 'vue'
import ProductCard from './components/ProductCard.vue'
import Cart from './components/Cart.vue'

const products = ref([
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 99.99,
    inStock: true,
    description: 'Comfortable over-ear design with noise isolation.',
    image: 'https://picsum.photos/id/1062/600/400'
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 149.99,
    inStock: false,
    description: 'Track fitness, messages, and more with style.',
    image: 'https://picsum.photos/id/1059/600/400'
  },
  {
    id: 3,
    name: 'Portable Speaker',
    price: 59.99,
    inStock: true,
    description: 'Big sound in a compact, water-resistant body.',
    image: 'https://picsum.photos/id/1060/600/400'
  },
  {
    id: 4,
    name: 'Gaming Mouse',
    price: 39.99,
    inStock: true,
    description: 'Ergonomic design with adjustable DPI settings.',
    image: 'https://picsum.photos/id/1051/600/400'
  },
  {
    id: 5,
    name: 'Mechanical Keyboard',
    price: 79.99,
    inStock: false,
    description: 'Tactile keys and RGB lighting for productivity.',
    image: 'https://picsum.photos/id/1080/600/400'
  },
  {
    id: 6,
    name: 'USB-C Hub',
    price: 29.99,
    inStock: true,
    description: 'Expand ports for your laptop with HDMI and USB 3.0.',
    image: 'https://picsum.photos/id/103/600/400'
  }
])

const cartCount = ref(0)
const showProducts = ref(true)
const discount = ref(10)
const cart = ref([])

function addToCart(product) {
  cart.value.push(product)
  cartCount.value += 1
  alert(`Added to cart: ${product.name}`)
}

function removeFromCart(index) {
  if (index >= 0 && index < cart.value.length) {
    cart.value.splice(index, 1)
    cartCount.value -= 1
  }
}

const totalPrice = computed(() => {
  return cart.value.reduce((sum, p) => sum + Number(p.price || 0), 0)
})
</script>

<template>
  <div>
    <Navbar :cart-count="cartCount" />

    <div class="container my-4">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h2 class="mb-0">Products</h2>
        <div class="d-flex gap-2">
          <button class="btn btn-primary" @click="showProducts = !showProducts">
            {{ showProducts ? 'Hide' : 'Show' }} Products
          </button>
          <span v-if="discount > 0" class="badge text-bg-success align-self-center">{{ discount }}% OFF today!</span>
        </div>
      </div>

      <p v-if="products.length === 0" class="text-muted">No products available</p>

      <div v-show="showProducts">
        <div class="row g-4">
          <div class="col-12 col-md-6 col-lg-4" v-for="product in products" :key="product.id">
            <ProductCard :product="product" @add-to-cart="addToCart" />
          </div>
        </div>
      </div>

      <hr class="my-4" />

      <div class="row g-4">
        <div class="col-12 col-lg-8">
          <h3>Cart</h3>
          <Cart :cart="cart" :total="totalPrice" @remove-from-cart="removeFromCart" />
        </div>
        <div class="col-12 col-lg-4">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">Summary</h5>
              <p class="card-text">Items in cart: <strong v-text="cartCount"></strong></p>
              <p class="card-text">Total: <strong>${{ totalPrice.toFixed(2) }}</strong></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  
</template>

<style scoped>
.out-of-stock {
  color: grey;
}
.in-stock {
  color: green;
}
.limited-stock {
  color: orange;
}
</style>
