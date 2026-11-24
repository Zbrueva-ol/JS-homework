const form = {
    email: document.getElementById('email'),
    password: document.getElementById('password'),
    button: document.querySelector('.button'),
    error: document.querySelector('.input-error'),
}


function checkForm(){
    const email = form.email.getElementsByTagName('input')[0].value
    const password = form.password.getElementsByTagName('input')[0].value
    if (email && password){
        form.button.classList.remove('disable')
    } else {
        form.button.classList.add('disable')
    }
}


function handleInput(e, name) {
    const { value } = e.target
    if (value) {
        form[name].classList.add('filed')
    } else {
        form[name].classList.remove('filed')
    }
    checkForm()
}

function deleteError () {
    form.email.classList.remove('error')
    form.error.classList.remove('view')
}

function validateEmail() {
    const {value} = form.email.getElementsByTagName('input')[0]
    const reg = /[a-z]{3,20}@[a-z]{3,10}\.[a-z]{2,4}/

    if (reg.test(value)){
        alert('Вы вошли!')
        deleteError ()
    } else {
        form.button.classList.add('disable')
        form.email.classList.add('error')
        form.error.classList.add('view')
    }
}


form.email.oninput = (e) => handleInput(e, 'email')
form.password.oninput  = (e) => handleInput(e, 'password')
form.button.onclick = validateEmail
form.email.getElementsByTagName('input')[0].onblur = validateEmail
form.email.getElementsByTagName('input')[0].onfocus = deleteError

// function onMaxClick() {
    
// }

// const getRandomColor = () => {
//     const colors = ['red', 'blue', 'green'];
//     return color[Math.floor(Math.random() * colors.length)];
// }

// function onMaxButtonClick() {
//     const maxButton = document.querySelector('#max-button');
    
//     maxButton.style.color = getRandomColor();
// }