const form = document.querySelector('#form');
const usernameInput = document.querySelector('#username');
const emailInput = document.querySelector('#email');
const passwordInput = document.querySelector('#password');
const confirmPasswordInput = document.querySelector('#confirm-password');

form.addEventListener('submit', (event) => {

    validateForm();

    if(isformValid() == true){
        form.submit();
    } else {
        event.preventDefault();
    }
});


// function to check is form vaid or not
function isformValid(){
    const inputContainers = form.querySelectorAll('.input-group');
    let result = true;
    inputContainers.forEach((container) => {
        if(container.classList.contains('error')){
            result = false;
        }
    });
    return result;
}

function validateForm() {
    // Username
    if(usernameInput.value.trim() == ''){
        setError(usernameInput, 'Name can not be blank');
    }else if(usernameInput.value.trim().length <3 || usernameInput.value.trim().length >15){
    setError(usernameInput, 'Name must be min 3 and max 15 characters');
    }else{
    setSuccess(usernameInput);
   }
    // Email
    if(emailInput.value.trim() == ''){
        setError(emailInput, 'Provide Email Address');
    }else if(isEmailValid(emailInput.value)){
        setSuccess(emailInput);
    }else {
        setError(emailInput, 'Provide valid Email address');
    }
    // Password
    if(passwordInput.value.trim() == ''){
        setError(passwordInput, 'Password cannot be blank');
    }else if(passwordInput.value.trim().length <6 || passwordInput.value.trim().length >20){
        setError(passwordInput, 'Password must be min 6 and max 20 characters');
    }else{
       setSuccess(passwordInput);
    }
    // Confirm Password
    if(confirmPasswordInput.value.trim() == ''){
        setError(confirmPasswordInput, 'Password cannot be blank');
    }else if(confirmPasswordInput.value !== passwordInput.value){
        setError(confirmPasswordInput, 'Password does not match');
    }else{
        setSuccess(confirmPasswordInput);
    }            
}

// making setError function
function setError(element, errorMessage){
    const parent = element.parentElement;
    if(parent.classList.contains('success')){
        parent.classList.remove('success');
    }
    parent.classList.add('error');
    const paragraph = parent.querySelector('p');
    paragraph.textContent = errorMessage; 
}

// making setSuccess function
function setSuccess(element){
    const parent = element.parentElement;
    if(parent.classList.contains('error')){
        parent.classList.remove('error')
    }
    parent.classList.add('success');
}

function isEmailValid(email){
    const reg = /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
    return reg.test(email);
}