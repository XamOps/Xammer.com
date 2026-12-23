import { validateApplication } from './applyValidation';
import { jobIdFromSlug } from '../../services/careersApi';

const file = (name, size = 1000) => ({ name, size });
const valid = {
  name: 'Asha Verma', email: 'asha@example.com', phone: '+91 98765 43210', linkedin_url: '',
  cover_letter: '', resume: file('cv.pdf'), consent: true,
};

test('a complete application passes', () => {
  expect(validateApplication(valid)).toEqual({});
});

test('every rule reports its field', () => {
  const errors = validateApplication({
    name: 'A', email: 'nope', phone: '12', linkedin_url: 'https://evil.example/x',
    cover_letter: 'x'.repeat(5001), resume: file('cv.exe'), consent: false,
  });
  expect(Object.keys(errors).sort()).toEqual(['consent', 'cover_letter', 'email', 'linkedin_url', 'name', 'phone', 'resume']);
});

test('resume size and presence', () => {
  expect(validateApplication({ ...valid, resume: file('cv.docx', 6 * 1024 * 1024) }).resume).toMatch(/5 MB/);
  expect(validateApplication({ ...valid, resume: null }).resume).toBeTruthy();
  expect(validateApplication({ ...valid, linkedin_url: 'https://www.linkedin.com/in/asha' })).toEqual({});
});

test('job id comes from the slug', () => {
  expect(jobIdFromSlug('senior-aws-solutions-architect-12')).toBe(12);
  expect(jobIdFromSlug('42')).toBe(42);
  expect(jobIdFromSlug('no-number')).toBeNull();
  expect(jobIdFromSlug(null)).toBeNull();
});
