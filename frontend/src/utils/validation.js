const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateLogin = ({ email, password }) => {
  const errors = {};
  if (!EMAIL_REGEX.test(email.trim())) errors.email = "Enter a valid email";
  if (!password) errors.password = "Password is required";
  return errors;
};

export const validateRegister = (form) => {
  const errors = validateLogin(form);
  if (!form.name.trim()) errors.name = "Name is required";
  if (form.password.length < 6) errors.password = "Password must be at least 6 characters";
  return errors;
};

export const validateEvent = (form) => {
  const errors = {};
  if (!form.title.trim()) errors.title = "Title is required";
  if (!form.description.trim()) errors.description = "Description is required";
  if (!form.location.trim()) errors.location = "Location is required";
  if (!form.date) errors.date = "Date and time are required";
  else if (new Date(form.date) <= new Date()) errors.date = "Date must be in the future";
  if (!Number.isInteger(Number(form.totalSeats)) || Number(form.totalSeats) < 1) {
    errors.totalSeats = "Enter a whole number greater than zero";
  }
  return errors;
};