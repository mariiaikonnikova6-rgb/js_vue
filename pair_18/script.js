let form = document.querySelector('register-form');
let username = document.querySelector('#username');
let email = document.querySelector('#email');
let password = document.querySelector('#password');
let confirmPassword = document.querySelector('#confirm-password');
let terms = document.querySelector('#terms');
let result = document.querySelector('#result');

function showError(input, errorID, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    document.querySelector(errorID).textContent = message;
    return false;

}

function showSuccess(input, errorID) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    document.querySelector(errorID).textContent = " ";
    return true;
}

function validateUsername() {
    if(username.value.trim().length < 2) {
        return showError(username, "#username-error", "Введіть більше двох символів");
    }
    return showSuccess(username, "#username-error");
}


function validateEmail() {
    if(email.value.trim() === '' || email.checkValidity()) {
        return showError(email)

    }
    return showSuccess(username, "#email-error");
}

function validatePassword() {
    if(password.value.length < 8) {
        return showError(password, 'password-error', 'Пароль мінімум 8 символів')


    }
    return showSuccess(password, "#password-error");
}


function validateConfirmPassword() {

    if(confirmPassword.value === '' || confirmPassword.value !== password.value) {
        return showError(confirmPassword, '#confirm-password', 'Паролі не збігаються');
    }
    return showSuccess(confirmPassword, "#confirm-password");
}

function validateTerms() {
    if(!terms.checked) {
        return showError(terms.value);

    }
}