import { createApp } from 'vue'
import './style.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import App from './App.vue'
import Navbar from './components/Navbar.vue'

const app = createApp(App)
app.component('Navbar', Navbar)
app.mount('#app')
