import { describe, expect, it } from 'vitest'
import { isValidEmail, isPasswordLongEnough, isCorrectCredentials } from './auth-utils.js'

describe('Проверка email', () => {
  it('принимает корректный email', () => {
    expect(isValidEmail('test@example.com')).toBe(true)
  })

  it('отклоняет email без символа @', () => {
    expect(isValidEmail('testexample.com')).toBe(false)
  })

  it('отклоняет пустую строку', () => {
    expect(isValidEmail('')).toBe(false)
  })
})

describe('Проверка длины пароля', () => {
  it('принимает пароль из 8 символов', () => {
    expect(isPasswordLongEnough('12345678')).toBe(true)
  })

  it('отклоняет пароль короче 8 символов', () => {
    expect(isPasswordLongEnough('1234567')).toBe(false)
  })
})

describe('Проверка учетных данных', () => {
  it('принимает правильные данные', () => {
    expect(isCorrectCredentials('example@test.ex', 'TEST123JS!')).toBe(true)
  })

  it('отклоняет неправильный email', () => {
    expect(isCorrectCredentials('wrong@test.ex', 'TEST123JS!')).toBe(false)
  })

  it('отклоняет неправильный пароль', () => {
    expect(isCorrectCredentials('example@test.ex', 'wrong123')).toBe(false)
  })
})
