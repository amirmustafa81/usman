'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useId } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Menu,
  X,
  ChevronDown,
  Plus,
  Minus,
  Check,
  GraduationCap,
  HeartPulse,
  ShoppingBag,
  Landmark,
  Building2,
  Truck,
  BriefcaseBusiness,
  Rocket,
  Send,
} from 'lucide-react';
import { services, projects, industries, stack } from '@/lib/content';
import { ProjectVisual } from './artwork';
export function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path d="M5 8h8v18a6 6 0 0 0 12 0V8h8v18a14 14 0 0 1-28 0Z" fill="currentColor" />
        <path d="M20 8h7v14h9v7H20Z" fill="#9175ff" />
      </svg>
      <span>
        unique<span className="logo-lab">lab</span>
        <span className="logo-period">.</span>
      </span>
    </span>
  );
}
export function Header() {
  const pathname = usePathname();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 16);
    fn();
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  useEffect(() => {
    function esc(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, []);
  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-wrap">
        <Link href="/" aria-label="Unique Lab home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <button
          className="mobile-toggle"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="main-navigation" className={open ? 'open' : ''} aria-label="Main navigation">
          <Link href="/" onClick={() => setOpen(false)}>
            Home
          </Link>
          <details className="nav-services">
            <summary>
              Services <ChevronDown size={12} />
            </summary>
            <div className="nav-dropdown">
              <Link href="/services" onClick={() => setOpen(false)}>
                All services
              </Link>
              {services.map((s) => (
                <Link key={s.slug} href={'/services/' + s.slug} onClick={() => setOpen(false)}>
                  {s.name}
                </Link>
              ))}
            </div>
          </details>
          {[
            ['Technologies', 'technologies'],
            ['About Us', 'about'],
            ['Insights', 'insights'],
            ['Contact', 'contact'],
          ].map(([n, p]) => (
            <Link key={p} href={'/' + p} onClick={() => setOpen(false)}>
              {n}
            </Link>
          ))}
          <Link href="/contact" className="button button-small" onClick={() => setOpen(false)}>
            Let’s Talk <span className="button-plus">+</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
export function Reveal({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0.9, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.7 }}
    >
      {children}
    </motion.div>
  );
}
export function FAQ({ items }: { items: string[][] }) {
  return (
    <div className="faq-list">
      {items.map(([q, a], i) => (
        <details className="faq-item" key={q} open={i === 0}>
          <summary>
            {q}
            <Plus className="faq-plus" size={18} />
            <Minus className="faq-minus" size={18} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
export function IndustryGrid() {
  const [active, setActive] = useState(0);
  const id = useId();
  const icons = [
    GraduationCap,
    HeartPulse,
    ShoppingBag,
    Landmark,
    Building2,
    Truck,
    BriefcaseBusiness,
    Rocket,
  ];
  return (
    <div className="industry-layout">
      <div className="industry-buttons">
        {industries.map(([name], i) => {
          const Icon = icons[i];
          return (
            <button
              key={name}
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              aria-controls={id}
              className={active === i ? 'selected' : ''}
            >
              <Icon size={21} />
              {name}
              <Plus size={15} />
            </button>
          );
        })}
      </div>
      <div id={id} className="industry-detail" aria-live="polite">
        {(() => {
          const Icon = icons[active];
          return <Icon size={54} strokeWidth={1} />;
        })()}
        <h3>{industries[active][0]}</h3>
        <p>{industries[active][1]}</p>
        <Link href="/contact">Discuss a solution</Link>
        <small>Potential solution areas, rather than claims of past industry experience.</small>
      </div>
    </div>
  );
}
export function TechnologyTabs() {
  const [tab, setTab] = useState('Frontend');
  return (
    <div className="technology-tabs">
      <div className="tab-row" role="tablist" aria-label="Technology categories">
        {Object.keys(stack).map((s) => (
          <button
            key={s}
            id={'tab-' + s.replaceAll(' ', '')}
            role="tab"
            aria-selected={tab === s}
            aria-controls="technology-panel"
            onClick={() => setTab(s)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault();
                const keys = Object.keys(stack);
                const next =
                  keys[
                    (keys.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : keys.length - 1)) %
                      keys.length
                  ];
                setTab(next);
                document.getElementById('tab-' + next.replaceAll(' ', ''))?.focus();
              }
            }}
            tabIndex={tab === s ? 0 : -1}
          >
            {s}
          </button>
        ))}
      </div>
      <div
        id="technology-panel"
        role="tabpanel"
        aria-labelledby={'tab-' + tab.replaceAll(' ', '')}
        className="tech-logos"
      >
        {stack[tab].map((t, i) => (
          <div key={t}>
            <span className={`tech-symbol symbol-${i}`}>
              {t === 'React' ? (
                <svg viewBox="0 0 50 50" aria-hidden="true">
                  <circle cx="25" cy="25" r="3" fill="currentColor" />
                  {[0, 60, 120].map((r) => (
                    <ellipse
                      key={r}
                      cx="25"
                      cy="25"
                      rx="22"
                      ry="8"
                      stroke="currentColor"
                      fill="none"
                      strokeWidth="1.7"
                      transform={`rotate(${r} 25 25)`}
                    />
                  ))}
                </svg>
              ) : t === 'Next.js' ? (
                <svg viewBox="0 0 50 50" aria-hidden="true">
                  <circle
                    cx="25"
                    cy="25"
                    r="22"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M17 34V16L38 42M32 16v16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              ) : (
                <span>{t === 'TypeScript' ? 'TS' : t === 'Vue.js' ? 'V' : t.slice(0, 2)}</span>
              )}
            </span>
            <strong>{t}</strong>
          </div>
        ))}
      </div>
      <p className="technology-note">
        Illustrative technology options. Project recommendations and company expertise are subject
        to confirmation.
      </p>
    </div>
  );
}
export function WorkGallery() {
  const [filter, setFilter] = useState('All projects');
  const options = ['All projects', ...Array.from(new Set(projects.map((p) => p.category)))];
  return (
    <>
      <div className="filter-row" aria-label="Filter projects">
        {options.map((o) => (
          <button
            key={o}
            aria-pressed={filter === o}
            className={filter === o ? 'active' : ''}
            onClick={() => setFilter(o)}
          >
            {o}
          </button>
        ))}
      </div>
      <div className="work-grid">
        {projects
          .filter((p) => filter === 'All projects' || p.category === filter)
          .map((p) => (
            <Link className="project-card" href={'/work/' + p.slug} key={p.slug}>
              <ProjectVisual tone={p.tone} />
              <div className="project-meta">
                <div>
                  <h3>
                    {p.name}
                    <span> / {p.type}</span>
                  </h3>
                  <p>{p.description}</p>
                </div>
                <span className="project-link">
                  View case study <Plus size={15} />
                </span>
              </div>
              <div className="tags">
                {p.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </Link>
          ))}
      </div>
    </>
  );
}
export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'success'>('idle');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [started] = useState(() => Date.now());
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const next: Record<string, string> = {};
    for (const field of ['name', 'email', 'service', 'budget', 'timeline', 'description'])
      if (!String(values[field] || '').trim()) next[field] = 'Please complete this field.';
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(values.email)))
      next.email = 'Enter a valid email address.';
    if (String(values.description || '').trim().length < 20)
      next.description = 'Please share at least 20 characters about your project.';
    if (values.consent !== 'on') next.consent = 'Please confirm you have read the privacy notice.';
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus('error');
      setMessage('Please review the highlighted fields.');
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    setStatus('loading');
    setMessage('');
    try {
      const r = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, startedAt: started }),
      });
      const data = await r.json();
      if (!r.ok)
        throw new Error(data.error || 'Your inquiry could not be delivered. Please try again.');
      setStatus('success');
      setMessage(data.message);
      form.reset();
    } catch (error) {
      setStatus('error');
      setMessage(
        error instanceof Error ? error.message : 'We could not connect. Please try again.',
      );
    }
  }
  function field(name: string, label: string, type = 'text', required = true) {
    return (
      <div className="form-field">
        <label htmlFor={name}>
          {label}
          {!required && <span> (optional)</span>}
        </label>
        <input
          id={name}
          name={name}
          type={type}
          autoComplete={
            { name: 'name', email: 'email', company: 'organization', phone: 'tel' }[name]
          }
          aria-required={required}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
          maxLength={name === 'email' ? 254 : 160}
        />
        {errors[name] && (
          <small className="field-error" id={`${name}-error`}>
            {errors[name]}
          </small>
        )}
      </div>
    );
  }
  function select(name: string, label: string, options: string[]) {
    return (
      <div className="form-field">
        <label htmlFor={name}>{label}</label>
        <select
          name={name}
          id={name}
          aria-required="true"
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
          defaultValue=""
        >
          <option value="" disabled>
            Select an option
          </option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        {errors[name] && (
          <small className="field-error" id={`${name}-error`}>
            {errors[name]}
          </small>
        )}
      </div>
    );
  }
  return (
    <form onSubmit={submit} noValidate className="inquiry-form">
      <div className="form-grid">
        {field('name', 'Full name')}
        {field('email', 'Work email', 'email')}
        {field('company', 'Company name', 'text', false)}
        {field('phone', 'Phone number', 'tel', false)}
        {select('service', 'Service required', [
          ...services.map((s) => s.name),
          'Multiple Services',
          'Other / Not Sure',
        ])}
        {select('budget', 'Estimated budget', [
          'Under $5,000',
          '$5,000–$10,000',
          '$10,000–$25,000',
          '$25,000–$50,000',
          '$50,000+',
          'Let’s Discuss',
        ])}
      </div>
      {select('timeline', 'Expected timeline', [
        'As soon as practical',
        '1–3 months',
        '3–6 months',
        '6+ months',
        'Let’s discuss',
      ])}
      <div className="form-field">
        <label htmlFor="description">Tell us about your project</label>
        <textarea
          id="description"
          name="description"
          rows={5}
          maxLength={8000}
          placeholder="What are you hoping to build? What challenge would it solve?"
          aria-required="true"
          aria-invalid={!!errors.description}
          aria-describedby={errors.description ? 'description-error' : undefined}
        />
        {errors.description && (
          <small className="field-error" id="description-error">
            {errors.description}
          </small>
        )}
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Leave this blank</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="consent">
        <input
          type="checkbox"
          name="consent"
          aria-invalid={!!errors.consent}
          aria-describedby={errors.consent ? 'consent-error' : undefined}
        />
        <span>
          I have read the <Link href="/privacy-policy">privacy notice</Link> and consent to being
          contacted about this inquiry.
        </span>
      </label>
      {errors.consent && (
        <small id="consent-error" className="field-error">
          {errors.consent}
        </small>
      )}
      <button className="button" disabled={status === 'loading'}>
        {status === 'loading' ? 'Sending your inquiry…' : 'Send Project Inquiry'}
        <Send size={16} />
      </button>
      <div role={status === 'error' ? 'alert' : 'status'} className={`form-message ${status}`}>
        {message}
      </div>
    </form>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-intro">
            <Link href="/">
              <Logo />
            </Link>
            <p>
              Thoughtful design.
              <br />
              Reliable engineering.
              <br />
              Digital possibilities.
            </p>
            <span className="brand-proposal">Proposed brand identity</span>
          </div>
          <div>
            <h3>Services</h3>
            {services.map((s) => (
              <Link key={s.slug} href={'/services/' + s.slug}>
                {s.name}
              </Link>
            ))}
          </div>
          <div>
            <h3>Company</h3>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Let’s Talk</Link>
          </div>
          <div>
            <h3>Explore</h3>
            <Link href="/technologies">Technologies</Link>
            <Link href="/insights">Insights</Link>
            <Link href="/contact">Start a Project</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Unique Lab. All rights reserved.</span>
          <div>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">Terms & Conditions</Link>
          </div>
          <span>Built with purpose.</span>
        </div>
      </div>
    </footer>
  );
}
