import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

// 引入路由和Pinia
import router from './router'
import { createPinia } from 'pinia'

// 创建Vue实例，注册插件
const app = createApp(App)
app.use(router)
app.use(createPinia())

app.mount('#app')