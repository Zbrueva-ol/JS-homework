const form = {
    email: document.getElementById('email'),
    password: document.getElementById('password'),
    button: document.querySelector('.button'),
    error: document.querySelector('.input-error'),
}

const emailInput = form.email.querySelector('input')
const passwordInput = form.password.querySelector('input')
const loginForm = document.getElementById('login-form')
const formMessage = document.getElementById('form-message')
const rememberCheckbox = document.getElementById('remember')

const correctEmail = "example@test.ex"
const correctPassword = "TEST123JS!"

loginForm.noValidate = true

function checkForm(){
    const email = emailInput.value
    const password = passwordInput.value

    if (email && password){
        form.button.classList.remove('disable')
        form.button.disabled = false
    } else {
        form.button.classList.add('disable')
        form.button.disabled = true
    }
}


function handleInput(e, name) {
    const { value } = e.target
    if (value) {
        form[name].classList.add('filed')
    } else {
        form[name].classList.remove('filed')
    }

    if (name === 'email') {
        deleteError()
    }
    if (name === 'password') {
        form.password.classList.remove('error')
        passwordInput.setAttribute('aria-invalid', 'false')
    }
    formMessage.textContent = ''

    checkForm()
}

function deleteError () {
    form.email.classList.remove('error')
    form.error.classList.remove('view')
    emailInput.setAttribute('aria-invalid', 'false')
}

function validateEmail() {
    const value = emailInput.value
    const reg = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/

    if (reg.test(value)){
        deleteError ()
        return true
    } else {
        form.email.classList.add('error')
        form.error.classList.add('view')
        emailInput.setAttribute('aria-invalid', 'true')
        return false
    }
}

function showFormMessage(message, type) {
    formMessage.textContent = message

    formMessage.classList.remove('success', 'error')

    if (type) {
        formMessage.classList.add(type)
    }
}

function handleSubmit(event) {
    event.preventDefault()

    showFormMessage('', '')

    const isEmailValid = validateEmail()

    if (!isEmailValid) {
        return
    }

    const email = emailInput.value
    const password = passwordInput.value

    if (password.length < 8) {
        form.password.classList.add('error')
        passwordInput.setAttribute('aria-invalid', 'true')

        showFormMessage(
            'Пароль должен содержать не менее 8 символов',
            'error'
        )

        return
    }

    form.password.classList.remove('error')
    passwordInput.setAttribute('aria-invalid', 'false')

    if (email === correctEmail && password === correctPassword) {
        saveSession(email, password)

        showFormMessage(
            'Вы успешно вошли!',
            'success'
        )
    } else {
        showFormMessage(
            'Неверный email или пароль',
            'error'
        )
    }
}

function saveSession(email, password) {
    const storage = rememberCheckbox.checked
        ? localStorage
        : sessionStorage

    const otherStorage = rememberCheckbox.checked
        ? sessionStorage
        : localStorage

    storage.setItem('authEmail', email)
    storage.setItem('authPassword', password)

    otherStorage.removeItem('authEmail')
    otherStorage.removeItem('authPassword')
}

function restoreSession() {
    const localEmail = localStorage.getItem('authEmail')
    const localPassword = localStorage.getItem('authPassword')

    const sessionEmail = sessionStorage.getItem('authEmail')
    const sessionPassword = sessionStorage.getItem('authPassword')

    let savedEmail = null
    let savedPassword = null
    let isRemembered = false


    if (localEmail && localPassword) {
        savedEmail = localEmail
        savedPassword = localPassword
        isRemembered = true
    }

    else if (sessionEmail && sessionPassword) {
        savedEmail = sessionEmail
        savedPassword = sessionPassword
    }

    if (savedEmail && savedPassword) {
        emailInput.value = savedEmail
        passwordInput.value = savedPassword

        form.email.classList.add('filed')
        form.password.classList.add('filed')
    }

    rememberCheckbox.checked = isRemembered
}

form.email.oninput = (e) => handleInput(e, 'email')
form.password.oninput  = (e) => handleInput(e, 'password')
loginForm.addEventListener('submit', handleSubmit)
emailInput.onblur = validateEmail
emailInput.onfocus = deleteError

restoreSession()
checkForm()