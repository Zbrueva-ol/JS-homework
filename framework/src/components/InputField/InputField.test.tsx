
 // @vitest-environment jsdom

import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { InputField } from './InputField'

afterEach(cleanup)

describe('Поле ввода', () => {
  it('отображает подпись и поле ввода', () => {
    render(
      <InputField
        id="email"
        label="Электронная почта"
        type="email"
        value=""
        autoComplete="email"
        error=""
        onChange={() => {}}
      />,
    )

    expect(screen.getByLabelText('Электронная почта')).toBeTruthy()
  })

  it('передает введенное значение в onChange', () => {
    const onChange = vi.fn()

    render(
      <InputField
        id="email"
        label="Электронная почта"
        type="email"
        value=""
        autoComplete="email"
        error=""
        onChange={onChange}
      />,
    )

    fireEvent.change(screen.getByLabelText('Электронная почта'), {
      target: { value: 'test@example.com' },
    })

    expect(onChange).toHaveBeenCalledWith('test@example.com')
  })

  it('показывает ошибку при некорректном значении', () => {
    render(
      <InputField
        id="email"
        label="Электронная почта"
        type="email"
        value="wrong"
        autoComplete="email"
        error="Введите корректный email"
        onChange={() => {}}
      />,
    )

    const input = screen.getByLabelText('Электронная почта')

    expect(input.getAttribute('aria-invalid')).toBe('true')
    expect(input.getAttribute('aria-describedby')).toBe('email-error')
    expect(screen.getByRole('alert').textContent).toBe(
      'Введите корректный email',
    )
  })

  it('не показывает ошибку при корректном состоянии', () => {
    render(
      <InputField
        id="email"
        label="Электронная почта"
        type="email"
        value="test@example.com"
        autoComplete="email"
        error=""
        onChange={() => {}}
      />,
    )

    const input = screen.getByLabelText('Электронная почта')

    expect(input.getAttribute('aria-invalid')).toBe('false')
    expect(input.getAttribute('aria-describedby')).toBeNull()
    expect(screen.queryByRole('alert')).toBeNull()
  })

  it('вызывает обработчики фокуса и потери фокуса', () => {
    const onFocus = vi.fn()
    const onBlur = vi.fn()

    render(
      <InputField
        id="email"
        label="Электронная почта"
        type="email"
        value=""
        autoComplete="email"
        error=""
        onChange={() => {}}
        onFocus={onFocus}
        onBlur={onBlur}
      />,
    )

    const input = screen.getByLabelText('Электронная почта')

    fireEvent.focus(input)
    fireEvent.blur(input)

    expect(onFocus).toHaveBeenCalledTimes(1)
    expect(onBlur).toHaveBeenCalledTimes(1)
  })

  it('добавляет классы заполненного поля и ошибки', () => {
    const { container } = render(
      <InputField
        id="email"
        label="Электронная почта"
        type="email"
        value="wrong"
        autoComplete="email"
        error="Введите корректный email"
        onChange={() => {}}
      />,
    )

    const label = container.querySelector('label')

    expect(label?.classList.contains('filed')).toBe(true)
    expect(label?.classList.contains('error')).toBe(true)
  })
})
