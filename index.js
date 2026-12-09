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

function handleSubmit(event) {
    event.preventDefault()

    formMessage.textContent = ''

    const isEmailValid = validateEmail()

    if (!isEmailValid) {
        return
    }

    const email = emailInput.value
    const password = passwordInput.value

    if (password.length < 8) {
        form.password.classList.add('error')
        formMessage.textContent = 'Пароль должен содержать не менее 8 символов'
        passwordInput.setAttribute('aria-invalid', 'true')
        return
    }

    form.password.classList.remove('error')
    passwordInput.setAttribute('aria-invalid', 'false')

    if (email === correctEmail && password === correctPassword) {
        saveSession(email)
        formMessage.textContent = 'Вы успешно вошли!'
    } else {
        formMessage.textContent = 'Неверный email или пароль'
    }
}

function saveSession(email) {
    if (rememberCheckbox.checked) {
        localStorage.setItem('authEmail', email)
        sessionStorage.removeItem('authEmail')
    } else {
        sessionStorage.setItem('authEmail', email)
        localStorage.removeItem('authEmail')
    }
}

function restoreSession() {
    const savedEmail = localStorage.getItem('authEmail') || sessionStorage.getItem('authEmail')

    if (savedEmail) {
        emailInput.value = savedEmail

        form.email.classList.add('filed')

        rememberCheckbox.checked = Boolean(
            localStorage.getItem('authEmail')
        )
    }
}

form.email.oninput = (e) => handleInput(e, 'email')
form.password.oninput  = (e) => handleInput(e, 'password')
loginForm.addEventListener('submit', handleSubmit)
emailInput.onblur = validateEmail
emailInput.onfocus = deleteError

restoreSession()
checkForm()