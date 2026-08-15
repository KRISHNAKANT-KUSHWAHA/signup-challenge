const form = document.getElementById('signup-form');
const email = document.getElementById('email');
const password = document.getElementById('password');
const emailMessage = document.getElementById('email-message');
const passwordMessage = document.getElementById('password-message');
const successMessage = document.getElementById('success-message');

function isEmailValid(value) {
  return value.length > 3 && value.includes('@') && value.includes('.');
}

function isPasswordValid(value) {
  return value.length > 8;
}

function validateForm() {
  const validEmail = isEmailValid(email.value);
  const validPassword = isPasswordValid(password.value);

  emailMessage.hidden = validEmail;
  passwordMessage.hidden = validPassword;
  successMessage.hidden = !(validEmail && validPassword);

  return validEmail && validPassword;
}

email.addEventListener('input', validateForm);
password.addEventListener('input', validateForm);

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!validateForm()) return;

  if (window.confirm('Do you want to submit the form?')) {
    window.alert('Successful signup!');
  } else {
    form.reset();
    validateForm();
  }
});
