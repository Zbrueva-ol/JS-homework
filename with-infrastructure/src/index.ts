import { isValidEmail, isPasswordLongEnough, isCorrectCredentials } from './auth-utils.js'

// Получаем элемент по селектору
function getElement<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector)

  if (!element) {
    throw new Error(`Элемент ${selector} не найден`)
  }

  return element
}

// Элементы формы
const form = {
  email: getElement<HTMLLabelElement>(`#email`),
  password: getElement<HTMLLabelElement>(`#password`),
  button: getElement<HTMLButtonElement>(`.button`),
  error: getElement<HTMLDivElement>(`.input-error`),
}

const emailInput = getElement<HTMLInputElement>(`#email input`)
const passwordInput = getElement<HTMLInputElement>(`#password input`)

const loginForm = getElement<HTMLFormElement>(`#login-form`)
const formMessage = getElement<HTMLDivElement>(`#form-message`)
const rememberCheckbox = getElement<HTMLInputElement>(`#remember`)

loginForm.noValidate = true

// Проверяем заполнение полей
function checkForm(): void {
  const isFilled = Boolean(emailInput.value && passwordInput.value)

  form.button.classList.toggle(`disable`, !isFilled)
  form.button.disabled = !isFilled
}

// Обрабатываем ввод данных
function handleInput(input: HTMLInputElement, name: `email` | `password`): void {
  const { value } = input
  const field = name === `email` ? form.email : form.password

  field.classList.toggle(`filed`, Boolean(value))

  if (name === `email`) {
    deleteError()
  }

  if (name === `password`) {
    form.password.classList.remove(`error`)
    passwordInput.setAttribute(`aria-invalid`, `false`)
  }

  formMessage.textContent = ``
  checkForm()
}

// Удаляем ошибку email
function deleteError(): void {
  form.email.classList.remove(`error`)
  form.error.classList.remove(`view`)
  emailInput.setAttribute(`aria-invalid`, `false`)
}

// Проверяем email
function validateEmail(): boolean {
  const value = emailInput.value

  if (isValidEmail(value)) {
    deleteError()
    return true
  }

  form.email.classList.add(`error`)
  form.error.classList.add(`view`)
  emailInput.setAttribute(`aria-invalid`, `true`)

  return false
}

// Обрабатываем отправку формы
function handleSubmit(event: SubmitEvent): void {
  event.preventDefault()
  formMessage.textContent = ``

  if (!validateEmail()) {
    return
  }

  const email = emailInput.value
  const password = passwordInput.value

  if (!isPasswordLongEnough(password)) {
    form.password.classList.add(`error`)
    formMessage.textContent = `Пароль должен содержать не менее 8 символов`
    passwordInput.setAttribute(`aria-invalid`, `true`)
    return
  }

  form.password.classList.remove(`error`)
  passwordInput.setAttribute(`aria-invalid`, `false`)

  if (isCorrectCredentials(email, password)) {
    saveSession(email, password)
    formMessage.textContent = `Вы успешно вошли!`
  } else {
    formMessage.textContent = `Неверный email или пароль`
  }
}

// Сохраняем сессию
function saveSession(email: string, password: string): void {
  const storage = rememberCheckbox.checked
    ? localStorage
    : sessionStorage

  const otherStorage = rememberCheckbox.checked
    ? sessionStorage
    : localStorage

  storage.setItem(`authEmail`, email)
  storage.setItem(`authPassword`, password)

  otherStorage.removeItem(`authEmail`)
  otherStorage.removeItem(`authPassword`)
}

// Восстанавливаем сохраненную сессию
function restoreSession(): void {
  const localEmail = localStorage.getItem(`authEmail`)
  const localPassword = localStorage.getItem(`authPassword`)

  const sessionEmail = sessionStorage.getItem(`authEmail`)
  const sessionPassword = sessionStorage.getItem(`authPassword`)

  let savedEmail: string | null = null
  let savedPassword: string | null = null
  let isRemembered = false

  if (localEmail && localPassword) {
    savedEmail = localEmail
    savedPassword = localPassword
    isRemembered = true
  } else if (sessionEmail && sessionPassword) {
    savedEmail = sessionEmail
    savedPassword = sessionPassword
  }

  if (savedEmail && savedPassword) {
    emailInput.value = savedEmail
    passwordInput.value = savedPassword

    form.email.classList.add(`filed`)
    form.password.classList.add(`filed`)
  }

  rememberCheckbox.checked = isRemembered
}

// Подключаем обработчики событий
emailInput.addEventListener(`input`, () => {
  handleInput(emailInput, `email`)
})

passwordInput.addEventListener(`input`, () => {
  handleInput(passwordInput, `password`)
})

loginForm.addEventListener(`submit`, handleSubmit)

emailInput.addEventListener(`blur`, () => {
  validateEmail()
})

emailInput.addEventListener(`focus`, deleteError)

// Инициализация формы
restoreSession()
checkForm()
