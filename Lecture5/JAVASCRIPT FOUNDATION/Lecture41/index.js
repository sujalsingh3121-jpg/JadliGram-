
const form = document.querySelector("#form");
const username = document.querySelector("#name");
const bio = document.querySelector("#bio");
const LIMIT = 150;
const charCount = document.querySelector("#charcount");
const checkbox = document.querySelector("#checkbox");
const country = document.querySelector("#country");
const password = document.querySelector("#password");
const passwordHint = document.querySelector("#password-hint");
const email = document.querySelector("#email");
const usernameError = document.querySelector("#error-message");
const emailError = document.querySelector("#email-error");

charCount.textContent = `${LIMIT} characters remaining`;

function showError(errorElement, errorMessage) {
    errorElement.textContent = errorMessage;
}

function clearError(errorElement) {
    errorElement.textContent = "";
}

function isValidUsername() {
    const value = username.value.trim();

    if (value.length === 0) {
        showError(usernameError, "Please enter your name");
        return false;
    }

    if (value.length < 3) {
        showError(usernameError, "Username must be at least 3 characters");
        return false;
    }

    clearError(usernameError);
    return true;
}

function isValidEmail() {
    if (!email.validity.valid) {
        showError(emailError, "Please enter a valid email address");
        return false;
    }

    clearError(emailError);
    return true;
}

function validPassword(password){
    if(password.value.trim().length===0){
        showError(password, "Please Enter your passwprd")
        return false
    }
    if(username.value.trim().length < 8){
        showError(password,"password must be 8 char's")
        return false 
    }
    clearError(username)
    return true  
}


form.addEventListener("submit", (event) => {
    event.preventDefault();

    const isUsernameValid = isValidUsername();
    const isEmailValid = isValidEmail();
    const isPasswordValid = password.value.length >= 8;
    const areTermsAccepted = checkbox.checked;

    if (isUsernameValid && isEmailValid && isPasswordValid && areTermsAccepted) {
        console.log("Form is valid");
        console.log({
            username: username.value.trim(),
            password: password.value,
            email: email.value,
            bio: bio.value,
            termsAccepted: areTermsAccepted,
            country: country.value
        });
    } else {
        console.log("Form is invalid");
    }
});

username.addEventListener("input", isValidUsername);

email.addEventListener("input", isValidEmail);

bio.addEventListener("input", () => {
    const remaining = LIMIT - bio.value.length;
    charCount.textContent = `${remaining} characters remaining`;
});

checkbox.addEventListener("change", () => {
    console.log("Terms accepted:", checkbox.checked);
});

country.addEventListener("change", () => {
    console.log("Country:", country.value);
});

password.addEventListener("focus", () => {
    passwordHint.classList.remove("hidden");
});

password.addEventListener("blur", () => {
    passwordHint.classList.add("hidden");
});

