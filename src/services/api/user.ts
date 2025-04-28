import api from '@/services/api/api'
import { useUserStore } from '@/stores/user'

export async function get() {
  const response = await api.get('user', {
    headers: {
      Authorization: `Bearer ${useUserStore().getToken()}`,
    },
  })
  return response.data
}
