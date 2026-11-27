// Configuración de clases y selectores para la validación de formularios
const validationConfig = {
  formSelector: ".popup__form",
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button_save",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__error_visible",
};

// Muestra el mensaje de error debajo del campo
function showInputError(formElement, inputElement, errorMessage, config) {
  const errorElement = formElement.querySelector(`#${inputElement.id}-error`);
  inputElement.classList.add(config.inputErrorClass);
  errorElement.textContent = errorMessage;
  errorElement.classList.add(config.errorClass);
}

// Oculta el mensaje de error del campo
function hideInputError(formElement, inputElement, config) {
  const errorElement = formElement.querySelector(`#${inputElement.id}-error`);
  inputElement.classList.remove(config.inputErrorClass);
  errorElement.classList.remove(config.errorClass);
  errorElement.textContent = "";
}

// Revisa la validez de un campo y muestra u oculta su error
function checkInputValidity(formElement, inputElement, config) {
  if (!inputElement.validity.valid) {
    showInputError(formElement, inputElement, inputElement.validationMessage, config);
  } else {
    hideInputError(formElement, inputElement, config);
  }
}

// Devuelve true si al menos un campo no es válido
function hasInvalidInput(inputElements) {
  return inputElements.some((inputElement) => !inputElement.validity.valid);
}

// Activa o desactiva el botón de envío según la validez de los campos
function toggleButtonState(inputElements, buttonElement, config) {
  if (hasInvalidInput(inputElements)) {
    buttonElement.classList.add(config.inactiveButtonClass);
    buttonElement.disabled = true;
  } else {
    buttonElement.classList.remove(config.inactiveButtonClass);
    buttonElement.disabled = false;
  }
}

// Agrega los listeners de validación a todos los campos de un formulario
function setEventListeners(formElement, config) {
  const inputElements = Array.from(formElement.querySelectorAll(config.inputSelector));
  const buttonElement = formElement.querySelector(config.submitButtonSelector);

  toggleButtonState(inputElements, buttonElement, config);

  inputElements.forEach((inputElement) => {
    inputElement.addEventListener("input", () => {
      checkInputValidity(formElement, inputElement, config);
      toggleButtonState(inputElements, buttonElement, config);
    });
  });
}

// Activa la validación en todos los formularios de la página
function enableValidation(config) {
  const formElements = Array.from(document.querySelectorAll(config.formSelector));
  formElements.forEach((formElement) => {
    setEventListeners(formElement, config);
  });
}

// Limpia los errores de un formulario y actualiza el estado de su botón
function resetValidation(formElement, config) {
  const inputElements = Array.from(formElement.querySelectorAll(config.inputSelector));
  const buttonElement = formElement.querySelector(config.submitButtonSelector);

  inputElements.forEach((inputElement) => {
    hideInputError(formElement, inputElement, config);
  });
  toggleButtonState(inputElements, buttonElement, config);
}

enableValidation(validationConfig);
