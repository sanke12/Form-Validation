const form = document.getElementById("form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const button = document.getElementById("btn");

form.addEventListener('submit', (e) => {
    e.preventDefault();

    ValidateInputs();
})

/*The trim(): method in JavaScript removes whitespace from 
both ends of a string without altering the original string
*/

const ValidateInputs = () => {
    const usernameValue = username.value.trim();
    const emailValue = email.value.trim();
    const passwordvalue = password.value.trim();
    const confirmPasswordValue = confirmPassword.value.trim();

    if (usernameValue === '') {
        setError(username, 'username is required');
    }
    else {
        setSuccess(username);
    }
    if (emailValue === '') {
        setError(email, "email is required");
    }
    else if (!isValidEmail(emailValue)) {
        setError(email, "Provid a valid email address");
    }
    else {
        setSuccess(email);
    }
    if (passwordvalue === '') {
        setError(password, 'password is required');
    }
    else if (passwordvalue.length < 8) {
        setError(password, 'password must be at least 8 charcters');
    }
    else {
        setSuccess(password);
    }
    if (confirmPasswordValue === '') {
        setError(confirmPassword, 'please confirm your password');
    }
    else if (confirmPasswordValue != passwordvalue) {
        setError(confirmPassword, "password does't match");
    }
    else {
        setSuccess(confirmPassword);
    }
}

const setError = (element, message) => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');
    errorDisplay.innerText = message;

    inputControl.classList.add('error');
    inputControl.classList.remove('success')
}
const setSuccess = element => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');
    errorDisplay.innerText = '';

    inputControl.classList.add('success')
    inputControl.classList.remove('error');
}
function isValidEmail(e){
    var reg = /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
    return reg.test(e);
}