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

  function setToken(tokenData: string | null) {
    if (tokenData != null) {
      localStorage.setItem('token', tokenData)
    } else {
      localStorage.removeItem('token')
    }
  }

  function setUser(userData: User | null) {
    if (userData != null) {
      localStorage.setItem('user', JSON.stringify(userData))
    } else {
      localStorage.removeItem('user')
    }
  }

  return { getUser, getToken, setToken, setUser }
})
