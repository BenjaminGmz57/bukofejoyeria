const loginForm = document.querySelector("#login-form");
const loginFeedback = document.querySelector("#login-feedback");
const accountModeToggle = document.querySelector("#account-mode-toggle");
const nameField = document.querySelector("#name-field");
const confirmPasswordField = document.querySelector("#confirm-password-field");
const nameInput = document.querySelector("#name");
const passwordInput = document.querySelector("#password");
const confirmPasswordInput = document.querySelector("#confirm-password");
const formEyebrow = document.querySelector(".auth-form__eyebrow");
const pageHeading = document.querySelector(".auth-form-panel h2");
const formIntro = document.querySelector(".auth-form__intro");
const submitLabel = document.querySelector("#submit-label");
const registerPrompt = document.querySelector("#register-prompt");

let isCreatingAccount = window.location.hash === "#crear-cuenta";

function updateAccountMode() {
    nameField.hidden = !isCreatingAccount;
    confirmPasswordField.hidden = !isCreatingAccount;
    nameInput.required = isCreatingAccount;
    confirmPasswordInput.required = isCreatingAccount;
    passwordInput.autocomplete = isCreatingAccount ? "new-password" : "current-password";
    passwordInput.minLength = isCreatingAccount ? 8 : 0;
    formEyebrow.textContent = isCreatingAccount ? "ÚNETE A NUESTRA HISTORIA" : "BIENVENIDO DE VUELTA";
    pageHeading.textContent = isCreatingAccount ? "Crear cuenta" : "Iniciar sesión";
    formIntro.textContent = isCreatingAccount
        ? "Completa tus datos para crear tu cuenta."
        : "Ingresa tus datos para continuar.";
    submitLabel.textContent = isCreatingAccount ? "Crear cuenta" : "Iniciar sesión";
    registerPrompt.textContent = isCreatingAccount ? "¿Ya tienes una cuenta?" : "¿Aún no tienes cuenta?";
    accountModeToggle.textContent = isCreatingAccount ? "Iniciar sesión" : "Crear cuenta";
    loginFeedback.hidden = true;
}

accountModeToggle.addEventListener("click", () => {
    isCreatingAccount = !isCreatingAccount;
    history.replaceState(null, "", isCreatingAccount ? `${location.pathname}#crear-cuenta` : location.pathname);
    updateAccountMode();
});

loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (isCreatingAccount && passwordInput.value !== confirmPasswordInput.value) {
        loginFeedback.textContent = "Las contraseñas no coinciden.";
    } else {
        loginFeedback.textContent = isCreatingAccount
            ? "La creación de cuentas aún no está habilitada. Tus datos no se enviaron."
            : "El inicio de sesión aún no está habilitado. Tus datos no se enviaron.";
    }
    loginFeedback.hidden = false;
});

updateAccountMode();
