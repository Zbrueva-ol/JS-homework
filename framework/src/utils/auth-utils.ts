
const correctEmail = 'example@test.ex'
const correctPassword = 'TEST123JS!'

export function isValidEmail(value: string): boolean {
  const reg = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/

  return reg.test(value)
}

export function isPasswordLongEnough(password: string): boolean {
  return password.length >= 8
}

export function isCorrectCredentials(
  email: string,
  password: string,
): boolean {
  return email === correctEmail && password === correctPassword
}
