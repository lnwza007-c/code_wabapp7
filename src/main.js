import { createApp } from 'vue'
import App from '@/App.vue'
import { registerPlugins } from '@core/utils/plugins'

import { useAuthStore } from './store/auth'
import { auth } from './firebase'

// Styles
import '@core/scss/template/index.scss'
import '@layouts/styles/index.scss'

// Create vue app
// const app = createApp(App)


// Register plugins
// registerPlugins(app)

// Mount vue app
// app.mount('#app')

let firstInit = false;
auth.onAuthStateChanged((user) => {
  if(!firstInit) {
    const app = createApp(App)
    registerPlugins(app)

    if (user) {
      try {
        let authStore = useAuthStore()
        authStore.user = user
      } catch (e) {
        console.log(e)
      }
    } else {
      if(document.location.pathname !== '/login') {
        document.location.href = '/login'
      }
    }

    app.mount('#app')
    firstInit = true
  }
});
