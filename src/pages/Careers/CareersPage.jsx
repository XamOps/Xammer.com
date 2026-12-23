import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, Clock, ArrowRight, Zap, Heart, Users, TrendingUp, Search, Briefcase } from 'lucide-react';
import SEO from '../../components/common/SEO';
import { CAREERS_SEO } from '../../utils/seoData';
import PageHero from '../../components/common/PageHero';
import {
  getDepartments, getEmploymentTypes, getLocations, isCareersApiConfigured, jobIdFromSlug, listJobs,
} from '../../services/careersApi';
import JobDetail from './JobDetail';
import './CareersPage.css';

const perks = [
  { icon: <TrendingUp size={20} />, color: 'violet', title: 'Fast Career Growth',        desc: 'Clear career ladders, mentorship from senior architects, and support for AWS/Azure/GCP certifications — fully funded by Xammer.' },
  { icon: <Users size={20} />,      color: 'blue',   title: 'World-Class Team',          desc: 'Work alongside engineers who have built infrastructure for 1,000+ companies. Learn from the best in the Indian cloud industry.' },
  { icon: <Zap size={20} />,        color: 'teal',   title: 'Real Impact',               desc: 'Your work directly reduces cloud costs, prevents security incidents, and keeps mission-critical systems running for real businesses.' },
  { icon: <Heart size={20} />,      color: 'green',  title: 'People-First Culture',      desc: 'Flexible hours, remote-friendly roles, health benefits, and a leadership team that genuinely listens to its engineers.' },
];

const PAGE_SIZE = 10;
const BADGE_COLORS = ['violet', 'blue', 'red', 'teal', 'green', 'orange', 'cyan'];
const badgeColor = (department) => (department ? BADGE_COLORS[department.id % BADGE_COLORS.length] : 'blue');

const useDebounced = (value, delay = 350) => {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
};

const JobsSection = ({ onOpen }) => {
  const [filters, setFilters] = useState({ q: '', department_id: '', employment_type_id: '', location: '' });
  const [page, setPage] = useState(1);
  const [options, setOptions] = useState({ departments: [], types: [], locations: [] });
  const [state, setState] = useState({ status: 'loading', jobs: [], meta: null, message: '' });
  const query = useDebounced(filters.q);

  useEffect(() => {
    const controller = new AbortController();
    Promise.all([getDepartments(controller.signal), getEmploymentTypes(controller.signal), getLocations(controller.signal)])
      .then(([departments, types, locations]) => setOptions({ departments, types, locations }))
      .catch(() => { /* filters are optional; the list shows its own error */ });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setState((current) => ({ ...current, status: 'loading' }));
    listJobs({ ...filters, q: query, page, limit: PAGE_SIZE }, controller.signal)
      .then((body) => setState({ status: 'ready', jobs: body.data, meta: body.meta, message: '' }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ status: 'error', jobs: [], meta: null, message: error.message });
      });
    return () => controller.abort();
  }, [query, filters.department_id, filters.employment_type_id, filters.location, page]); // eslint-disable-line react-hooks/exhaustive-deps

  const setFilter = (name) => (event) => {
    setFilters((current) => ({ ...current, [name]: event.target.value }));
    setPage(1);
  };
  const hasFilters = Object.values(filters).some(Boolean);
  const total = state.meta ? state.meta.total : 0;

  return (
    <>
      <div className="careers-jobs__header">
        <div className="section-label">Open Positions</div>
        <h2 className="section-title">
          {state.status === 'ready' && !hasFilters ? `Current Openings — ${total} ${total === 1 ? 'Role' : 'Roles'}` : 'Current Openings'}
        </h2>
        <div className="divider" />
      </div>

      <div className="careers-filters glass-card" role="search">
        <label className="careers-filters__search">
          <Search size={16} />
          <input type="search" placeholder="Search roles" value={filters.q} onChange={setFilter('q')} maxLength={100}
                 aria-label="Search roles" />
        </label>
        <select value={filters.department_id} onChange={setFilter('department_id')} aria-label="Department">
          <option value="">All departments</option>
          {options.departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
        <select value={filters.location} onChange={setFilter('location')} aria-label="Location">
          <option value="">All locations</option>
          {options.locations.map((l) => <option key={l.name} value={l.name}>{l.name}</option>)}
        </select>
        <select value={filters.employment_type_id} onChange={setFilter('employment_type_id')} aria-label="Employment type">
          <option value="">All types</option>
          {options.types.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
      </div>

      <div className="careers-jobs__list" aria-busy={state.status === 'loading'}>
        {state.status === 'loading' && !state.jobs.length && <div className="careers-state glass-card">Loading openings…</div>}
        {state.status === 'error' && <div className="careers-state glass-card" role="alert">{state.message}</div>}
        {state.status === 'ready' && !state.jobs.length && (
          <div className="careers-state glass-card">
            {hasFilters ? 'No openings match your search.' : 'There are no open positions right now. Check back soon!'}
          </div>
        )}
        {state.jobs.map((job) => (
          <div className={`careers-jobs__card glass-card ${state.status === 'loading' ? 'careers-jobs__card--stale' : ''}`} key={job.id}>
            <div className="careers-jobs__top">
              <div>
                <div className="careers-jobs__title">{job.title}</div>
                <div className="careers-jobs__meta">
                  {job.department && <span className={`badge badge-${badgeColor(job.department)}`}>{job.department.name}</span>}
                  {job.employment_type && <span className="careers-jobs__meta-item"><Clock size={13} /> {job.employment_type.name}</span>}
                  {job.location && <span className="careers-jobs__meta-item"><MapPin size={13} /> {job.location}</span>}
                  {job.experience && <span className="careers-jobs__meta-item"><Briefcase size={13} /> Exp: {job.experience}</span>}
                </div>
              </div>
              <button type="button" className="btn-secondary careers-jobs__apply" onClick={() => onOpen(job)}>
                View &amp; Apply <ArrowRight size={14} />
              </button>
            </div>
            {job.summary && <p className="careers-jobs__desc">{job.summary}{job.summary.length >= 220 ? '…' : ''}</p>}
          </div>
        ))}
      </div>

      {state.meta && state.meta.pages > 1 && (
        <nav className="careers-pager" aria-label="Pagination">
          <button type="button" className="btn-secondary" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
          <span>Page {state.meta.page} of {state.meta.pages}</span>
          <button type="button" className="btn-secondary" disabled={page >= state.meta.pages} onClick={() => setPage(page + 1)}>Next</button>
        </nav>
      )}
    </>
  );
};

const CareersPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const jobId = useMemo(() => jobIdFromSlug(searchParams.get('job')), [searchParams]);

  const openJob = useCallback((job) => {
    setSearchParams({ job: job.slug });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [setSearchParams]);
  const closeJob = useCallback(() => setSearchParams({}), [setSearchParams]);

  return (
    <>
      <SEO
        title={CAREERS_SEO.title}
        description={CAREERS_SEO.description}
        keywords={CAREERS_SEO.keywords}
        canonical={CAREERS_SEO.canonical}
        ogImage={CAREERS_SEO.ogImage}
      />
      <main>
        {jobId ? (
          <section className="careers-jobs section">
            <JobDetail jobId={jobId} onBack={closeJob} />
          </section>
        ) : (
          <>
            <PageHero
              badge="We're Hiring Across Multiple Roles"
              title="Build the Future of Cloud"
              highlight="With Us"
              subtitle="Join a team of 180+ certified cloud engineers working on some of India's most complex cloud infrastructure challenges. Funded certifications, fast growth, real impact."
              accent="violet"
            />

            {/* Perks */}
            <section className="careers-perks section">
              <div className="container">
                <div className="careers-perks__header">
                  <div className="section-label">Why Xammer</div>
                  <h2 className="section-title">Why Engineers Choose Xammer</h2>
                  <div className="divider" />
                </div>
                <div className="careers-perks__grid">
                  {perks.map((p, i) => (
                    <div className={`careers-perks__card glass-card`} key={i}>
                      <div className={`careers-perks__icon careers-perks__icon--${p.color}`}>{p.icon}</div>
                      <h3 className="careers-perks__title">{p.title}</h3>
                      <p className="careers-perks__desc">{p.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Job openings (live from Odoo Recruitment) */}
            <section className="careers-jobs section">
              <div className="careers-jobs__bg" aria-hidden />
              <div className="container">
                {isCareersApiConfigured() ? (
                  <JobsSection onOpen={openJob} />
                ) : (
                  <div className="careers-state glass-card">Our openings are being updated. Please check back soon.</div>
                )}

                <div className="careers-jobs__cta glass-card">
                  <h3>Don't See a Perfect Fit?</h3>
                  <p>We're always looking for exceptional cloud engineers. Send your resume to <a href="mailto:careers@xammer.com">careers@xammer.com</a> with the role you'd want to build.</p>
                </div>
              </div>
            </section>
          </>
        )}
      </main>
    </>
  );
};

export default CareersPage;
