import axios from 'axios'

// URL base configurable mediante variable de entorno VUE_APP_BACKEND_URL
// Por ejemplo: VUE_APP_BACKEND_URL=http://localhost:5000
const BACKEND_URL = (process && process.env && process.env.VUE_APP_BACKEND_URL) || 'http://localhost:5000'

const api = axios.create({
  baseURL: BACKEND_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export default api
