/*
 * Client-side checks of the application form, for quick feedback only.
 * The Odoo API repeats every check on the server and has the last word.
 */
export const MAX_RESUME_MB = 5;
const RESUME_EXTENSIONS = ['pdf', 'doc', 'docx'];
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;
const PHONE_RE = /^\+?[0-9 ().-]{7,25}$/;

export const LIMITS = { name: 100, email: 120, phone: 30, linkedin_url: 200, cover_letter: 5000 };

export function validateApplication(values) {
  const errors = {};
  const name = (values.name || '').trim();
  const email = (values.email || '').trim();
  const phone = (values.phone || '').trim();
  const linkedin = (values.linkedin_url || '').trim();

  if (name.length < 2) errors.name = 'Please enter your full name.';
  else if (name.length > LIMITS.name) errors.name = `Must be ${LIMITS.name} characters or fewer.`;
  if (!EMAIL_RE.test(email) || email.length > LIMITS.email) errors.email = 'Please enter a valid email address.';
  const digits = phone.replace(/\D/g, '');
  if (!PHONE_RE.test(phone) || digits.length < 7 || digits.length > 15) {
    errors.phone = 'Please enter a valid phone number, e.g. +91 98765 43210.';
  }
  if (linkedin) {
    let valid = false;
    try {
      const url = new URL(linkedin);
      valid = ['http:', 'https:'].includes(url.protocol) && /(^|\.)linkedin\.com$/i.test(url.hostname);
    } catch {
      valid = false;
    }
    if (!valid) errors.linkedin_url = 'Please enter a LinkedIn profile URL (https://www.linkedin.com/in/...).';
  }
  if ((values.cover_letter || '').length > LIMITS.cover_letter) {
    errors.cover_letter = `Must be ${LIMITS.cover_letter} characters or fewer.`;
  }
  const file = values.resume;
  if (!file) errors.resume = 'Please attach your resume (PDF, DOC or DOCX).';
  else {
    const extension = (file.name.split('.').pop() || '').toLowerCase();
    if (!RESUME_EXTENSIONS.includes(extension)) errors.resume = 'Only PDF, DOC or DOCX files are accepted.';
    else if (file.size > MAX_RESUME_MB * 1024 * 1024) errors.resume = `The resume must be ${MAX_RESUME_MB} MB or smaller.`;
    else if (file.size === 0) errors.resume = 'The resume file is empty.';
  }
  if (!values.consent) errors.consent = 'Please accept the privacy policy to apply.';
  return errors;
}
