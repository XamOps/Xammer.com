/*
 * Client for the careers API served by Odoo (addon xammer_recruitment_api).
 *
 * The Odoo URL is set at build time:
 *   REACT_APP_CAREERS_API_URL=https://xrpp.xammer.com   (preprod)
 *   REACT_APP_CAREERS_API_URL=https://xrm.xammer.com    (production)
 * No credentials or keys are sent: the API is public and protected on the server.
 */
const BASE_URL = (process.env.REACT_APP_CAREERS_API_URL || '').replace(/\/+$/, '');
const JOBS_URL = `${BASE_URL}/api/v1/jobs`;

export const isCareersApiConfigured = () => Boolean(BASE_URL);

export class CareersApiError extends Error {
  constructor(code, message, status = 0, fields = {}) {
    super(message);
    this.code = code;
    this.status = status;
    this.fields = fields;
  }
}



const GENERIC_MESSAGE = 'We could not load our openings right now. Please try again in a moment.';

const toError = (status, body) => {
  const error = body && body.error;
  if (error) return new CareersApiError(error.code, error.message, status, error.fields || {});
  return new CareersApiError('server_error', GENERIC_MESSAGE, status);
};

async function getJson(path, params = {}, signal) {
  if (!BASE_URL) throw new CareersApiError('not_configured', GENERIC_MESSAGE);
  const query = new URLSearchParams(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== ''),
  ).toString();
  let response;
  try {
    response = await fetch(`${JOBS_URL}${path}${query ? `?${query}` : ''}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      credentials: 'omit',
      signal,
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new CareersApiError('network_error', GENERIC_MESSAGE);
  }
  let body = null;
  try {
    body = await response.json();
  } catch {
    /* not JSON */
  }
  if (!response.ok || !body || !body.success) throw toError(response.status, body);
  return body;
}

/** { data: [job], meta: { total, page, limit, pages } } */
export const listJobs = (params, signal) => getJson('', params, signal);
export const getJob = (id, signal) => getJson(`/${id}`, {}, signal).then((body) => body.data);
export const getDepartments = (signal) => getJson('/departments', {}, signal).then((body) => body.data);
export const getLocations = (signal) => getJson('/locations', {}, signal).then((body) => body.data);
export const getEmploymentTypes = (signal) => getJson('/employment-types', {}, signal).then((body) => body.data);

/**
 * Send an application (multipart). XMLHttpRequest is used for the upload progress.
 * Resolves with { message }; rejects with CareersApiError (fields holds per-field messages).
 */
export function applyToJob(jobId, formData, onProgress) {
  return new Promise((resolve, reject) => {
    if (!BASE_URL) {
      reject(new CareersApiError('not_configured', 'Applications are temporarily unavailable.'));
      return;
    }
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${JOBS_URL}/${jobId}/apply`);
    xhr.setRequestHeader('Accept', 'application/json');
    xhr.withCredentials = false;
    xhr.timeout = 120000;
    if (onProgress) {
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) onProgress(Math.round((event.loaded * 100) / event.total));
      };
    }
    xhr.onload = () => {
      let body = null;
      try {
        body = JSON.parse(xhr.responseText);
      } catch {
        /* not JSON */
      }
      if (xhr.status >= 200 && xhr.status < 300 && body && body.success) resolve(body.data);
      else reject(toError(xhr.status, body));
    };
    const networkError = () =>
      reject(new CareersApiError('network_error', 'Your application could not be sent. Please check your connection and try again.'));
    xhr.onerror = networkError;
    xhr.ontimeout = networkError;
    xhr.send(formData);
  });
}

/** "senior-aws-solutions-architect-12" -> 12 */
export const jobIdFromSlug = (slug) => {
  const match = /(?:^|-)(\d+)$/.exec(slug || '');
  return match ? Number(match[1]) : null;
};
