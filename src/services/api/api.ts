import axios from 'axios'
import { useUserStore } from '@/stores/user'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
})

api.interceptors.request.use((config) => {
  if (useUserStore().getToken()) {
    config.headers.setAuthorization(`Bearer ${useUserStore().getToken()}`)
  }

  return config
})

export default api
