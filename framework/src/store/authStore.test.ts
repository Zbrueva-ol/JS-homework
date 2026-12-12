
// @vitest-environment jsdom

import { beforeEach, describe, expect, it } from 'vitest'
import { useAuthStore } from './authStore'

describe('Проверка хранилища авторизации', () => {
  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()

    useAuthStore.setState({
      email: '',
      password: '',
      remember: false,
      emailError: '',
      passwordError: '',
      message: '',
      messageType: null,
    })
  })

  it('отклоняет неправильный email', () => {
    useAuthStore.getState().setEmail('wrong-email')
    useAuthStore.getState().validateEmail()

    expect(useAuthStore.getState().emailError).toBe(
      'Мы обыскали весь сервер, но такого пользователя не нашли. Точно регистрировался?',
    )
  })

  it('удаляет ошибку email', () => {
    useAuthStore.setState({ emailError: 'Мы обыскали весь сервер, но такого пользователя не нашли. Точно регистрировался?' })

    useAuthStore.getState().clearEmailError()

    expect(useAuthStore.getState().emailError).toBe('')
  })

  it('успешно авторизует пользователя', () => {
    const store = useAuthStore.getState()

    store.setEmail('example@test.ex')
    store.setPassword('TEST123JS!')
    store.setRemember(true)
    store.login()

    expect(useAuthStore.getState().message).toBe('Вы успешно вошли!')
    expect(useAuthStore.getState().messageType).toBe('success')
  })

  it('сохраняет данные в localStorage', () => {
    const store = useAuthStore.getState()

    store.setEmail('example@test.ex')
    store.setPassword('TEST123JS!')
    store.setRemember(true)
    store.login()

    expect(localStorage.getItem('authEmail')).toBe('example@test.ex')
    expect(localStorage.getItem('authPassword')).toBe('TEST123JS!')
  })

  it('сохраняет данные в sessionStorage', () => {
    const store = useAuthStore.getState()

    store.setEmail('example@test.ex')
    store.setPassword('TEST123JS!')
    store.setRemember(false)
    store.login()

    expect(sessionStorage.getItem('authEmail')).toBe('example@test.ex')
    expect(sessionStorage.getItem('authPassword')).toBe('TEST123JS!')
  })

  it('восстанавливает сохранённую сессию', () => {
    localStorage.setItem('authEmail', 'example@test.ex')
    localStorage.setItem('authPassword', 'TEST123JS!')

    useAuthStore.getState().restoreSession()

    expect(useAuthStore.getState().email).toBe('example@test.ex')
    expect(useAuthStore.getState().password).toBe('TEST123JS!')
    expect(useAuthStore.getState().remember).toBe(true)
  })
})
