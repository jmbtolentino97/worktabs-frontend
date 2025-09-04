export type User = {
  id: number
  name: string
  email: string
}

export type Project = {
  id: number
  name: string
  description: string
  tasks: Task[] | null
}

export type Task = {
  id: number
  project_id: number
  name: string
  description: string
}
