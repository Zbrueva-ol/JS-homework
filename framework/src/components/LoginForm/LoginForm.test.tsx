
 // @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LoginForm } from './LoginForm'
import { useAuthStore } from '../../store/authStore'

afterEach(cleanup)

// Очищаем хранилище перед каждым тестом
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

describe('Форма авторизации', () => {
  it('отображает все элементы формы', () => {
    render(<LoginForm />)

    expect(screen.getByRole('heading', { name: 'Авторизация' })).toBeTruthy()
    expect(screen.getByLabelText('Электронная почта')).toBeTruthy()
    expect(screen.getByLabelText('Пароль')).toBeTruthy()
    expect(screen.getByLabelText('Сохранять сессию')).toBeTruthy()
    expect(screen.getByRole('button', { name: "Рискнуть и войти" })).toBeTruthy()
  })

  it('показывает сообщение при пустой форме', async () => {
    const user = userEvent.setup()
    render(<LoginForm />)
    const button = screen.getByRole('button', { name: 'Рискнуть и войти' })
    expect(button.hasAttribute('disabled')).toBe(false)
    await user.click(button)
    expect(screen.getByText('Пустота — это красиво, но войти с ней не получится.')).toBeTruthy()
  })

  it('показывает ошибку email при потере фокуса', async () => {
    const user = userEvent.setup()
    render(<LoginForm />)

    const emailInput = screen.getByLabelText('Электронная почта')

    await user.click(emailInput)
    await user.tab()

    expect(screen.getByText('Мы обыскали весь сервер, но такого пользователя не нашли. Точно регистрировался?')).toBeTruthy()
  })

  it('убирает ошибку email при возвращении к полю', async () => {
    const user = userEvent.setup()
    render(<LoginForm />)

    const emailInput = screen.getByLabelText('Электронная почта')

    await user.type(emailInput, 'wrong-email')
    await user.tab()

    expect(screen.getByText('Мы обыскали весь сервер, но такого пользователя не нашли. Точно регистрировался?')).toBeTruthy()

    await user.click(emailInput)

    expect(screen.queryByText('Мы обыскали весь сервер, но такого пользователя не нашли. Точно регистрировался?')).toBeNull()
  })

  it('показывает сообщение об успешной авторизации', async () => {
    const user = userEvent.setup()
    render(<LoginForm />)

    await user.type(
      screen.getByLabelText('Электронная почта'),
      'example@test.ex',
    )

    await user.type(
      screen.getByLabelText('Пароль'),
      'TEST123JS!',
    )

    await user.click(screen.getByRole('button', { name: "Рискнуть и войти" }))

    expect(screen.getByText('Вы успешно вошли!')).toBeTruthy()
  })

  it('показывает ошибку при коротком пароле', async () => {
    const user = userEvent.setup()
    render(<LoginForm />)

    await user.type(
      screen.getByLabelText('Электронная почта'),
      'example@test.ex',
    )

    await user.type(
      screen.getByLabelText('Пароль'),
      '1234567',
    )

    await user.click(screen.getByRole('button', { name: "Рискнуть и войти" }))

    expect(
      screen.getByText('Пароль должен содержать не менее 8 символов'),
    ).toBeTruthy()
  })
})
