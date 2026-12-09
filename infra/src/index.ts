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

const correctEmail = `example@test.ex`
const correctPassword = `TEST123JS!`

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
  const reg = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/

  if (reg.test(value)) {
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

  if (password.length < 8) {
    form.password.classList.add(`error`)
    formMessage.textContent = `Пароль должен содержать не менее 8 символов`
    passwordInput.setAttribute(`aria-invalid`, `true`)
    return
  }

  form.password.classList.remove(`error`)
  passwordInput.setAttribute(`aria-invalid`, `false`)

  if (email === correctEmail && password === correctPassword) {
    saveSession(email)
    formMessage.textContent = `Вы успешно вошли!`
  }
  else {
    formMessage.textContent = `Неверный email или пароль`
  }
}

// Сохраняем сессию
function saveSession(email: string): void {
  if (rememberCheckbox.checked) {
    localStorage.setItem(`authEmail`, email)
    sessionStorage.removeItem(`authEmail`)
  }
  else {
    sessionStorage.setItem(`authEmail`, email)
    localStorage.removeItem(`authEmail`)
  }
}

// Восстанавливаем сохраненную сессию
function restoreSession(): void {
  const savedEmail
    = localStorage.getItem(`authEmail`)
      || sessionStorage.getItem(`authEmail`)

  if (savedEmail) {
    emailInput.value = savedEmail
    form.email.classList.add(`filed`)

    rememberCheckbox.checked = Boolean(
      localStorage.getItem(`authEmail`),
    )
  }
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
