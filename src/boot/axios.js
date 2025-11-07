import { boot } from 'quasar/wrappers'
import axios from 'axios'

// Base URL configurable mediante VUE_APP_BACKEND_URL
const BACKEND_URL = (process && process.env && process.env.VUE_APP_BACKEND_URL) || 'http://localhost:5000'

const api = axios.create({
  baseURL: BACKEND_URL,
  headers: { 'Content-Type': 'application/json' },
})

export default boot(({ app }) => {
  // inyecta $axios en la app (this.$axios / getCurrentInstance().appContext.config.globalProperties)
  app.config.globalProperties.$axios = api
})

// exportar la instancia para importarla directamente en componentes
export { api }
