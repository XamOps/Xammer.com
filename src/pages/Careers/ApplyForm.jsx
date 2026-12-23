import { useState } from 'react';
import { CheckCircle, FileText, AlertTriangle } from 'lucide-react';
import { Link } from '../../components/common/Link';
import { applyToJob } from '../../services/careersApi';
import { LIMITS, MAX_RESUME_MB, validateApplication } from './applyValidation';
import Turnstile, { TURNSTILE_SITE_KEY } from './Turnstile';

const EMPTY = { name: '', email: '', phone: '', linkedin_url: '', cover_letter: '', resume: null, consent: false };

const ApplyForm = ({ job }) => {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [message, setMessage] = useState('');
  const [progress, setProgress] = useState(0);
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaKey, setCaptchaKey] = useState(0);
  const [honeypot, setHoneypot] = useState('');

  const update = (name) => (event) => {
    const { type, checked, files, value } = event.target;
    const next = type === 'checkbox' ? checked : type === 'file' ? (files && files[0]) || null : value;
    setValues((current) => ({ ...current, [name]: next }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validateApplication(values);
    if (TURNSTILE_SITE_KEY && !captchaToken) found.captcha = 'Please complete the security check.';
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus('idle');
      return;
    }
    const data = new FormData();
    ['name', 'email', 'phone', 'linkedin_url', 'cover_letter'].forEach((key) => data.append(key, values[key].trim()));
    data.append('consent', 'true');
    data.append('resume', values.resume);
    data.append('captcha_token', captchaToken);
    data.append('website', honeypot);
    setStatus('submitting');
    setProgress(0);
    try {
      const result = await applyToJob(job.id, data, setProgress);
      setMessage(result.message);
      setStatus('success');
    } catch (error) {
      setErrors(error.fields || {});
      setMessage(error.message);
      setStatus('error');
      setCaptchaToken('');
      setCaptchaKey((key) => key + 1); // a token is single-use: get a new one
    }
  };

  if (status === 'success') {
    return (
      <div className="careers-apply__success glass-card" role="status">
        <CheckCircle size={36} />
        <h3>Application sent</h3>
        <p>{message}</p>
        <p className="careers-apply__muted">A confirmation has been sent to {values.email}.</p>
      </div>
    );
  }

  const field = (name, label, props = {}, required = true) => (
    <div className={`careers-apply__field ${errors[name] ? 'careers-apply__field--error' : ''}`}>
      <label htmlFor={`apply-${name}`}>{label}{required && <span aria-hidden> *</span>}</label>
      <input id={`apply-${name}`} name={name} value={values[name]} onChange={update(name)}
             maxLength={LIMITS[name]} aria-invalid={Boolean(errors[name])}
             aria-describedby={errors[name] ? `apply-${name}-error` : undefined} {...props} />
      {errors[name] && <span className="careers-apply__error" id={`apply-${name}-error`}>{errors[name]}</span>}
    </div>
  );

  const submitting = status === 'submitting';
  return (
    <form className="careers-apply glass-card" onSubmit={handleSubmit} noValidate>
      <h3 className="careers-apply__title">Apply for {job.title}</h3>
      <div className="careers-apply__grid">
        {field('name', 'Full name', { autoComplete: 'name' })}
        {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
        {field('phone', 'Phone', { type: 'tel', autoComplete: 'tel', placeholder: '+91 98765 43210' })}
        {field('linkedin_url', 'LinkedIn profile', { type: 'url', placeholder: 'https://www.linkedin.com/in/…' }, false)}
      </div>

      <div className={`careers-apply__field ${errors.resume ? 'careers-apply__field--error' : ''}`}>
        <label htmlFor="apply-resume">Resume<span aria-hidden> *</span></label>
        <label className="careers-apply__file" htmlFor="apply-resume">
          <FileText size={16} />
          <span>{values.resume ? values.resume.name : `PDF, DOC or DOCX, up to ${MAX_RESUME_MB} MB`}</span>
        </label>
        <input id="apply-resume" className="careers-apply__file-input" type="file" name="resume"
               accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
               onChange={update('resume')} aria-invalid={Boolean(errors.resume)} />
        {errors.resume && <span className="careers-apply__error">{errors.resume}</span>}
      </div>

      <div className={`careers-apply__field ${errors.cover_letter ? 'careers-apply__field--error' : ''}`}>
        <label htmlFor="apply-cover_letter">Cover letter</label>
        <textarea id="apply-cover_letter" name="cover_letter" rows={5} value={values.cover_letter}
                  onChange={update('cover_letter')} maxLength={LIMITS.cover_letter}
                  placeholder="Tell us why you would like to join Xammer (optional)" />
        {errors.cover_letter && <span className="careers-apply__error">{errors.cover_letter}</span>}
      </div>

      {/* Honeypot: hidden from people, filled by bots */}
      <div className="careers-apply__hp" aria-hidden="true">
        <label htmlFor="apply-website">Website</label>
        <input id="apply-website" name="website" tabIndex={-1} autoComplete="off" value={honeypot}
               onChange={(event) => setHoneypot(event.target.value)} />
      </div>

      <div className={`careers-apply__consent ${errors.consent ? 'careers-apply__field--error' : ''}`}>
        <label>
          <input type="checkbox" checked={values.consent} onChange={update('consent')} />
          <span>I agree that Xammer processes my data to evaluate my application, as described in the{' '}
            <Link to="/privacy-policy" target="_blank" rel="noopener">privacy policy</Link>.<span aria-hidden> *</span></span>
        </label>
        {errors.consent && <span className="careers-apply__error">{errors.consent}</span>}
      </div>

      <Turnstile onToken={setCaptchaToken} resetKey={captchaKey} />
      {errors.captcha && <span className="careers-apply__error">{errors.captcha}</span>}

      {status === 'error' && message && (
        <p className="careers-apply__alert" role="alert"><AlertTriangle size={16} /> {message}</p>
      )}
      {submitting && (
        <div className="careers-apply__progress" aria-label="Upload progress">
          <div style={{ width: `${progress}%` }} />
        </div>
      )}
      <button type="submit" className="btn-primary careers-apply__submit" disabled={submitting}>
        {submitting ? `Sending… ${progress}%` : 'Submit application'}
      </button>
    </form>
  );
};

export default ApplyForm;
