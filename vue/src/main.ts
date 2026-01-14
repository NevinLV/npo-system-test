import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'

const enableMocking = async () => {
    const { worker } = await import('./mocks/browser')

    return worker.start()
}
enableMocking().then(() => {
    createApp(App).use(router).mount('#app')
})
