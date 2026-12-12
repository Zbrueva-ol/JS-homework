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
const successImage = getElement<HTMLImageElement>(`#success-image`)
document.querySelectorAll<HTMLButtonElement>(".social-button").forEach(button => {
  button.addEventListener("click", () => {
    const overlay = document.createElement("button")
    overlay.type = "button"
    overlay.className = "social-overlay"
    overlay.setAttribute("aria-label", "Закрыть уведомление")

    const popup = document.createElement("div")
    popup.className = "social-popup"

    const image = document.createElement("img")
    image.src = "https://img01.rl0.ru/afisha/e750x-i/daily.afisha.ru/uploads/images/c/41/c41512d4e682b09d381fb89d6c0d51d5.jpg"
    image.alt = "Иллюстрация"

    const caption = document.createElement("div")
    caption.className = "social-caption"
    caption.textContent = "Пока в разработке"

    popup.append(image, caption)
    overlay.append(popup)
    overlay.addEventListener("click", () => overlay.remove(), { once: true })
    document.body.append(overlay)
  })
})
const rememberCheckbox = getElement<HTMLInputElement>(`#remember`)

loginForm.noValidate = true
form.button.textContent = `Рискнуть и войти`

// Проверяем заполнение полей
function checkForm(): void {
  form.button.disabled = false
  form.button.classList.remove(`disable`)
}

// Обрабатываем ввод данных
function handleInput(input: HTMLInputElement, name: `email` | `password`): void {
  const { value } = input
  const field = name === `email` ? form.email : form.password
  successImage.hidden = true

  field.classList.toggle(`filed`, Boolean(value))

  if (name === `email`) {
    deleteError()
  }

  if (name === `password`) {
    form.password.classList.remove(`error`)
    passwordInput.setAttribute(`aria-invalid`, `false`)
  }

  formMessage.textContent = ``
  formMessage.classList.remove(`error`)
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

  if (isValidEmail(value) && value.trim() === `example@test.ex`) {
    deleteError()
    return true
  }

  form.error.textContent = `Мы обыскали весь сервер, но такого пользователя не нашли. Точно регистрировался?`
  form.email.classList.add(`error`)
  form.error.classList.add(`view`)
  emailInput.setAttribute(`aria-invalid`, `true`)

  return false
}

// Обрабатываем отправку формы
function handleSubmit(event: SubmitEvent): void {
  event.preventDefault()
  successImage.hidden = true
  formMessage.textContent = ``
  formMessage.classList.remove(`error`)

  if (!emailInput.value.trim() || !passwordInput.value) {
    formMessage.textContent = `Пустота — это красиво, но войти с ней не получится.`
    return
  }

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
    successImage.hidden = false
  } else {
    form.password.classList.add(`error`)
    passwordInput.setAttribute(`aria-invalid`, `true`)
    formMessage.textContent = `Попробуй еще раз, только без кота на клавиатуре.`
    formMessage.classList.add(`error`)
  }
}

// Сохраняем сессию
function saveSession(email: string, password: string): void {
  const storage = rememberCheckbox.checked ? localStorage : sessionStorage

  const otherStorage = rememberCheckbox.checked ? sessionStorage : localStorage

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
