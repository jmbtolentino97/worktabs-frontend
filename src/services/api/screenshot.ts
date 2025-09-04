import api from '@/services/api/api'
import { formatDate } from '@/utils/date'

export async function getActiveDays(from: Date, to: Date): Promise<Date[]> {
  const response = await api.get('screenshots/active-days', {
    params: { from: formatDate(from), to: formatDate(to) },
  })

  return response.data.map((date: string) => new Date(date))
}
