
import { create } from 'zustand'
import {
  isValidEmail,
  isPasswordLongEnough,
  isCorrectCredentials,
} from '../utils/auth-utils'

interface AuthState {
  email: string
  password: string
  remember: boolean
  emailError: string
  passwordError: string
  message: string
  messageType: 'success' | 'error' | null

  setEmail: (value: string) => void
  setPassword: (value: string) => void
  setRemember: (value: boolean) => void
  clearMessage: () => void
  restoreSession: () => void
  login: () => void
  validateEmail: () => void
  clearEmailError: () => void
}

export const useAuthStore = create<AuthState>((set, get) => ({
  email: '',
  password: '',
  remember: false,
  emailError: '',
  passwordError: '',
  message: '',
  messageType: null,

  setEmail: (value) => {
    set({
      email: value,
      emailError: '',
      message: '',
      messageType: null,
    })
  },

  setPassword: (value) => {
    set({
      password: value,
      passwordError: '',
      message: '',
      messageType: null,
    })
  },

  setRemember: (value) => {
    set({ remember: value })
  },

  clearMessage: () => {
    set({
      message: '',
      messageType: null,
    })
  },

  validateEmail: () => {
    const { email } = get()

    if (isValidEmail(email) && email.trim() === "example@test.ex") {
        set({ emailError: '' })
    } else {
        set({ emailError: 'Мы обыскали весь сервер, но такого пользователя не нашли. Точно регистрировался?' })
    }
  },

  clearEmailError: () => {
    set({ emailError: '' })
  },

  restoreSession: () => {
    const localEmail = localStorage.getItem('authEmail')
    const localPassword = localStorage.getItem('authPassword')

    const sessionEmail = sessionStorage.getItem('authEmail')
    const sessionPassword = sessionStorage.getItem('authPassword')

    if (localEmail && localPassword) {
      set({
        email: localEmail,
        password: localPassword,
        remember: true,
      })
    } else if (sessionEmail && sessionPassword) {
      set({
        email: sessionEmail,
        password: sessionPassword,
        remember: false,
      })
    }
  },

  login: () => {
    const { email, password, remember } = get()

    if (!email.trim() || !password) {
      set({emailError:"",passwordError:"",message:"Пустота — это красиво, но войти с ней не получится.",messageType:"error"});
      return;
    }

    if (!isValidEmail(email) || email.trim() !== "example@test.ex") {
      set({
        emailError: 'Мы обыскали весь сервер, но такого пользователя не нашли. Точно регистрировался?',
        passwordError: '',
        message: '',
        messageType: null,
      })
      return
    }

    if (!isPasswordLongEnough(password)) {
      set({
        emailError: '',
        passwordError: 'Пароль должен содержать не менее 8 символов',
        message: '',
        messageType: null,
      })
      return
    }

    if (!isCorrectCredentials(email, password)) {
      set({
        passwordError: "Попробуй еще раз, только без кота на клавиатуре.",
        message: "",
        messageType: null,
      })
      return
    }

    const storage = remember ? localStorage : sessionStorage
    const otherStorage = remember ? sessionStorage : localStorage

    storage.setItem('authEmail', email)
    storage.setItem('authPassword', password)

    otherStorage.removeItem('authEmail')
    otherStorage.removeItem('authPassword')

    set({
      emailError: '',
      passwordError: '',
      message: 'Вы успешно вошли!',
      messageType: 'success',
    })
  },
}))
