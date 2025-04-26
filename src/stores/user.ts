import { defineStore } from 'pinia'

type User = {
  id: number
  name: string
  email: string
}

export const useUserStore = defineStore('user', () => {
  function getToken(): string | null {
    return localStorage.getItem('token')
  }

  function getUser(): User | null {
    const user = localStorage.getItem('user')
    if (user) return JSON.parse(user) as User

    return null
  }

  function setToken(tokenData: string) {
    localStorage.setItem('token', tokenData)
  }

  function setUser(userData: User) {
    localStorage.setItem('user', JSON.stringify(userData))
  }

  return { getUser, getToken, setToken, setUser }
})
