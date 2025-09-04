import type { AxiosRequestConfig } from 'axios'
import api from './api'
import type { Project } from '@/../types'

export async function getProjects(config?: AxiosRequestConfig<unknown>): Promise<Project[]> {
  const response = await api.get('projects', config)
  return response.data.data
}
