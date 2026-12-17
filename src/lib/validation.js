// The same limits are enforced again by the database (supabase/schema.sql).
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function length(value, label, min, max) {
  if (!value) return `${label} is required.`;
  if (value.length < min) return `${label} must be at least ${min} characters.`;
  if (value.length > max) return `${label} must be ${max} characters or fewer.`;
  return '';
}

function email(value) {
  if (!value) return 'Email address is required.';
  return EMAIL.test(value) && value.length <= 254 ? '' : 'Enter a valid email address, like name@school.org.';
}

function phone(value) {
  if (!value) return 'Phone number is required.';
  const digits = value.replace(/\D/g, '').length;
  const ok = /^\+?[0-9 ()-]+$/.test(value) && digits >= 7 && digits <= 15 && value.length <= 25;
  return ok ? '' : 'Enter a valid phone number (7 to 15 digits).';
}

const onlyErrors = (errors) => Object.fromEntries(Object.entries(errors).filter(([, v]) => v));

export const validateRegistration = (v) => onlyErrors({
  full_name: length(v.full_name, 'Full name', 2, 100),
  email: email(v.email),
  phone: phone(v.phone),
  institution: length(v.institution, 'Institution name', 2, 150),
  designation: length(v.designation, 'Designation', 2, 100),
  session_id: v.session_id ? '' : 'Choose the session you are interested in.',
});

export const validateContact = (v) => onlyErrors({
  name: length(v.name, 'Name', 2, 100),
  email: email(v.email),
  subject: length(v.subject, 'Subject', 2, 150),
  message: length(v.message, 'Message', 10, 2000),
});
