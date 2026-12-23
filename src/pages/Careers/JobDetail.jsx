import { useEffect, useState } from 'react';
import { ArrowLeft, Clock, MapPin, Calendar, Briefcase } from 'lucide-react';
import { getJob } from '../../services/careersApi';
import ApplyForm from './ApplyForm';

const formatDate = (iso) =>
  iso ? new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

const JobDetail = ({ jobId, onBack }) => {
  const [state, setState] = useState({ status: 'loading', job: null, message: '' });

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading', job: null, message: '' });
    getJob(jobId, controller.signal)
      .then((job) => setState({ status: 'ready', job, message: '' }))
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setState({ status: error.status === 404 ? 'missing' : 'error', job: null, message: error.message });
      });
    return () => controller.abort();
  }, [jobId]);

  const back = (
    <button type="button" className="careers-detail__back" onClick={onBack}>
      <ArrowLeft size={16} /> All openings
    </button>
  );

  if (state.status === 'loading') {
    return <div className="container careers-detail">{back}<div className="careers-state glass-card">Loading the job…</div></div>;
  }
  if (state.status !== 'ready') {
    return (
      <div className="container careers-detail">
        {back}
        <div className="careers-state glass-card" role="alert">
          {state.status === 'missing' ? 'This position is no longer open.' : state.message}
        </div>
      </div>
    );
  }

  const { job } = state;
  return (
    <div className="container careers-detail">
      {back}
      <article className="careers-detail__card glass-card">
        <h1 className="careers-detail__title">{job.title}</h1>
        <div className="careers-jobs__meta">
          {job.department && <span className="badge badge-blue">{job.department.name}</span>}
          {job.employment_type && <span className="careers-jobs__meta-item"><Clock size={13} /> {job.employment_type.name}</span>}
          {job.location && <span className="careers-jobs__meta-item"><MapPin size={13} /> {job.location}</span>}
          {job.experience && <span className="careers-jobs__meta-item"><Briefcase size={13} /> {job.experience}</span>}
          {job.deadline && <span className="careers-jobs__meta-item"><Calendar size={13} /> Apply by {formatDate(job.deadline)}</span>}
        </div>
        {/* Sanitized by Odoo (scripts, event handlers and styles are removed on the server). */}
        <div className="careers-detail__description" dangerouslySetInnerHTML={{ __html: job.description || '' }} />
      </article>
      <ApplyForm job={job} />
    </div>
  );
};

export default JobDetail;
