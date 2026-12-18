import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Pause, Play, X } from 'lucide-react';
import {
  DISCIPLINES,
  PROCESS_STEPS,
  STUDIO_AVATARS,
  STUDIO_FAQS,
  STUDIO_METRICS,
  STUDIO_NAV,
  WORK_CASES,
} from './data/studioData';
import { QavrinLogo } from './components/QavrinLogo';
import { SplitText } from './components/reactbits/SplitText';
import { FlowingMenu } from './components/reactbits/FlowingMenu';
import { SpotlightCard } from './components/reactbits/SpotlightCard';
import { DecryptedText } from './components/reactbits/DecryptedText';
import { CountUp } from './components/reactbits/CountUp';

const REEL_CLIPS = [
  {
    id: 'match-cut',
    label: 'Icon Match-Cut Study',
    detail: 'Geometric Q chevron morphs across brand tokens at 60 frames per second.',
    src: '/media/match-cut-reel.mp4',
    poster: '/media/work-motion-640.jpg',
  },
  {
    id: 'system-story',
    label: 'Motion UI System Reel',
    detail: 'Multi-act brand architecture reel in charcoal, warm beige, and orange.',
    src: '/media/system-story-preview.mp4',
    poster: '/media/system-story-poster.jpg',
  },
];

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNavId, setActiveNavId] = useState('services');
  const [activeDisciplineId, setActiveDisciplineId] = useState(DISCIPLINES[0].id);
  const [activeReelId, setActiveReelId] = useState(REEL_CLIPS[0].id);
  const [reelPlaying, setReelPlaying] = useState(false);
  const [showPhoneBar, setShowPhoneBar] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('Brand Identity & Web Build');
  const [summary, setSummary] = useState('');
  const [errors, setErrors] = useState({});
  const [formStatus, setFormStatus] = useState('');

  const reelVideoRef = useRef(null);
  const heroSectionRef = useRef(null);
  const briefSectionRef = useRef(null);
  const footerRef = useRef(null);

  const activeDiscipline =
    DISCIPLINES.find((item) => item.id === activeDisciplineId) ?? DISCIPLINES[0];
  const activeReel =
    REEL_CLIPS.find((clip) => clip.id === activeReelId) ?? REEL_CLIPS[0];

  useEffect(() => {
    document.body.classList.toggle('nav-locked', menuOpen);
    return () => document.body.classList.remove('nav-locked');
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    let heroVisible = true;
    let briefVisible = false;
    let footerVisible = false;

    const syncBar = () => {
      setShowPhoneBar(!heroVisible && !briefVisible && !footerVisible);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === heroSectionRef.current) {
            heroVisible = entry.isIntersecting;
          } else if (entry.target === briefSectionRef.current) {
            briefVisible = entry.isIntersecting;
          } else if (entry.target === footerRef.current) {
            footerVisible = entry.isIntersecting;
          } else if (entry.isIntersecting && entry.target.id) {
            setActiveNavId(entry.target.id);
          }
        }
        syncBar();
      },
      { threshold: 0.1 }
    );

    if (heroSectionRef.current) obs.observe(heroSectionRef.current);
    if (briefSectionRef.current) obs.observe(briefSectionRef.current);
    if (footerRef.current) obs.observe(footerRef.current);
    for (const navItem of STUDIO_NAV) {
      const el = document.getElementById(navItem.id);
      if (el) obs.observe(el);
    }

    return () => obs.disconnect();
  }, []);

  const toggleReelPlayback = () => {
    const video = reelVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setReelPlaying(true)).catch(() => setReelPlaying(false));
    } else {
      video.pause();
      setReelPlaying(false);
    }
  };

  const selectReel = (id) => {
    setActiveReelId(id);
    setReelPlaying(false);
  };

  const handleBriefSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!name.trim()) nextErrors.name = 'Write your name or studio contact.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Write a valid email address with an @ symbol.';
    }
    if (!summary.trim() || summary.trim().length < 12) {
      nextErrors.summary = 'Describe the project deliverables and target timeline.';
    }

    setErrors(nextErrors);

    const errorCount = Object.keys(nextErrors).length;
    if (errorCount > 0) {
      setFormStatus(`Fix ${errorCount} highlighted field${errorCount > 1 ? 's' : ''} before continuing.`);
      const firstInvalid = Object.keys(nextErrors)[0];
      const fieldEl = document.getElementById(`brief-${firstInvalid}`);
      fieldEl?.focus();
      return;
    }

    const subject = encodeURIComponent(`QAVRIN Project Brief: ${scope} (${name.trim()})`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nScope: ${scope}\n\nBrief:\n${summary.trim()}`
    );
    window.location.href = `mailto:hello@qavrin.example?subject=${subject}&body=${body}`;
    setFormStatus(
      'Mail client opened with your pre-filled project brief. Configure a live form endpoint when deploying to custom domains.'
    );
  };

  return (
    <>
      <header className={`nav nav--split ${menuOpen ? 'is-open' : ''}`}>
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Skip to content
          </a>

          <nav className="nav__links" aria-label="Main">
            <div className="nav__item">
              <a
                className="nav__link"
                href="#services"
                aria-current={activeNavId === 'services' ? 'location' : undefined}
              >
                Services
                <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                  <path
                    d="M3 4.5l3 3 3-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <div className="nav__menu">
                <div className="wrap grid">
                  {DISCIPLINES.map((item) => (
                    <a key={item.id} className="menu-card span-3" href={item.href}>
                      <div className="panel">
                        <img
                          className="frame__img"
                          src={item.src640}
                          width={640}
                          height={Math.round((640 * item.height) / item.width)}
                          alt={item.alt}
                          loading="lazy"
                        />
                      </div>
                      <span className="t-card">{item.name}</span>
                      <span className="t-small muted">{item.deliverables}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="nav__item">
              <a
                className="nav__link"
                href="#work"
                aria-current={activeNavId === 'work' ? 'location' : undefined}
              >
                Work
              </a>
            </div>
            <div className="nav__item">
              <a
                className="nav__link"
                href="#motion"
                aria-current={activeNavId === 'motion' ? 'location' : undefined}
              >
                Motion
              </a>
            </div>
            <div className="nav__item">
              <a
                className="nav__link"
                href="#questions"
                aria-current={activeNavId === 'questions' ? 'location' : undefined}
              >
                Questions
              </a>
            </div>
          </nav>

          <a className="nav__logo" href="#top" aria-label="QAVRIN Creative tech studio home">
            <QavrinLogo size={24} />
            <span className="nav__logo-text">QAVRIN</span>
          </a>

          <div className="nav__actions">
            <a className="btn btn--primary" href="#project-brief">
              Start a project
            </a>
          </div>

          <button
            className="nav__toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
          </button>
        </div>

        <div className="nav__sheet" aria-label="Mobile navigation">
          <ul className="nav__sheet-list">
            {STUDIO_NAV.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setMenuOpen(false)}>
                  <span>{link.label}</span>
                  <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <a
            className="btn btn--primary"
            href="#project-brief"
            onClick={() => setMenuOpen(false)}
          >
            Start a project
          </a>
        </div>
      </header>

      <main id="top">
        <section
          ref={heroSectionRef}
          className="hero hero--split"
          data-enter
          aria-labelledby="hero-h"
        >
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <h1 id="hero-h">
                  <SplitText text="Creative tech studio for modern brands." />
                </h1>
                <p className="hero__lead">
                  QAVRIN builds brand systems, custom websites, mobile apps, and digital motion across
                  four connected disciplines. Shipped as static architecture ready for free edge hosts.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#project-brief">
                    Start a project
                    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                      <path className="m-arrow__stem" d="M1 6h8" />
                      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                    </svg>
                  </a>
                  <a className="btn btn--secondary" href="#work">
                    See studio work
                  </a>
                </div>
              </div>

              <div className="hero__media span-6 start-7">
                <img
                  src="/media/studio-desk-1200.jpg"
                  srcSet="/media/studio-desk-640.jpg 640w, /media/studio-desk-1200.jpg 1200w"
                  sizes="(max-width: 639px) 342px, 628px"
                  width={1200}
                  height={800}
                  alt="Warm daylight MacBook studio workstation arranged for QAVRIN product design"
                  style={{ '--ly-pos': '50% 45%' }}
                  fetchPriority="high"
                />

                <div className="ly-float">
                  <div className="ly-float__row">
                    <span className="ly-live">Pronounced KAV-rin</span>
                    <span>4 disciplines</span>
                  </div>
                  <div className="ly-float__title">We shape what&apos;s next.</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="section ground-surface"
          id="services"
          style={{ '--h': 1 }}
          aria-labelledby="services-h"
        >
          <div className="wrap">
            <div className="section-head">
              <h2 id="services-h">
                Services and build scope.{' '}
                <span className="muted">Identity, interfaces, and frontend code in one system.</span>
              </h2>
            </div>

            <div className="grid grid--middle">
              <div className="span-5">
                <FlowingMenu
                  items={DISCIPLINES}
                  activeId={activeDisciplineId}
                  onSelect={setActiveDisciplineId}
                />
              </div>
              <div className="span-6 start-7">
                <div className="services__preview">
                  <img
                    src={activeDiscipline.src1200}
                    srcSet={`${activeDiscipline.src640} 640w, ${activeDiscipline.src1200} 1200w`}
                    sizes="(max-width: 1023px) 100vw, 628px"
                    width={activeDiscipline.width}
                    height={activeDiscipline.height}
                    alt={activeDiscipline.alt}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="section ground-inverse"
          id="work"
          aria-labelledby="work-h"
        >
          <div className="wrap">
            <div className="section-head">
              <h2 id="work-h">
                Selected studio work.{' '}
                <span className="muted">
                  Identity systems, static React builds, and mobile product interfaces.
                </span>
              </h2>
            </div>

            <div className="grid">
              {WORK_CASES.map((item) => (
                <div key={item.id} className="span-4">
                  <SpotlightCard>
                    <div className="work-card__media">
                      <img
                        src={item.src1200}
                        srcSet={`${item.src640} 640w, ${item.src1200} 1200w`}
                        sizes="(max-width: 1023px) 100vw, 410px"
                        width={item.width}
                        height={item.height}
                        alt={item.alt}
                        loading="lazy"
                      />
                    </div>
                    <div className="work-card__body">
                      <span className="work-card__meta">{item.discipline}</span>
                      <h3 className="work-card__title">{item.title}</h3>
                      <p className="work-card__desc">{item.summary}</p>
                    </div>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="section"
          id="motion"
          style={{ '--h': 1 }}
          aria-labelledby="motion-h"
        >
          <div className="wrap grid grid--middle">
            <div className="span-5">
              <div className="section-head">
                <h2 id="motion-h">
                  Studio motion reels.{' '}
                  <span className="muted">Portrait 60fps launch studies.</span>
                </h2>
              </div>
              <p className="lead-copy">{activeReel.detail}</p>

              <div className="motion-studio__tabs" role="tablist" aria-label="Studio reel selection">
                {REEL_CLIPS.map((clip) => (
                  <button
                    key={clip.id}
                    type="button"
                    role="tab"
                    aria-selected={clip.id === activeReelId}
                    className={`motion-studio__tab ${
                      clip.id === activeReelId ? 'is-selected' : ''
                    }`}
                    onClick={() => selectReel(clip.id)}
                  >
                    <span>{clip.label}</span>
                    <ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>

            <div className="span-6 start-7">
              <div className="motion-studio__stage">
                <div className="motion-studio__backdrop">
                  <img
                    src="/media/system-story-poster.jpg"
                    width={400}
                    height={711}
                    alt="QAVRIN motion identity composition frame"
                    loading="lazy"
                  />
                </div>
                <div className="motion-studio__phone">
                  <video
                    key={activeReel.src}
                    ref={reelVideoRef}
                    src={activeReel.src}
                    poster={activeReel.poster}
                    loop
                    muted
                    playsInline
                    preload="none"
                    onEnded={() => setReelPlaying(false)}
                    aria-label={activeReel.label}
                  />
                  <button
                    type="button"
                    className="btn btn--primary motion-studio__play"
                    onClick={toggleReelPlayback}
                  >
                    {reelPlaying ? (
                      <>
                        <Pause size={14} strokeWidth={1.8} aria-hidden="true" />
                        <span>Pause reel</span>
                      </>
                    ) : (
                      <>
                        <Play size={14} strokeWidth={1.8} aria-hidden="true" />
                        <span>Watch reel</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="section ground-surface"
          id="process"
          style={{ '--h': 1, '--hm': 2 }}
          aria-labelledby="process-h"
        >
          <div className="wrap">
            <div className="section-head">
              <h2 id="process-h">
                Studio build process.{' '}
                <span className="muted">Brand brief to static edge deployment.</span>
              </h2>
            </div>

            <div className="grid grid--middle">
              <div className="span-5">
                <ul className="process-rows">
                  {PROCESS_STEPS.map((step) => (
                    <li key={step.phase} className="process-row">
                      <div className="process-row__top">
                        <h3>{step.title}</h3>
                        <DecryptedText text={step.specLabel} className="process-row__spec" />
                      </div>
                      <p>{step.detail}</p>
                    </li>
                  ))}
                </ul>

                <dl className="metrics-band">
                  {STUDIO_METRICS.map((metric) => (
                    <div key={metric.label} className="metrics-band__item">
                      <dd className="metrics-band__val">
                        <CountUp to={metric.value} suffix={metric.suffix} />
                      </dd>
                      <dt className="metrics-band__label">{metric.label}</dt>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="span-6 start-7">
                <div className="process-visual">
                  <img
                    src="/media/studio-dark-1200.jpg"
                    srcSet="/media/studio-dark-640.jpg 640w, /media/studio-dark-1200.jpg 1200w"
                    sizes="(max-width: 1023px) 100vw, 628px"
                    width={1200}
                    height={1500}
                    alt="Dark architectural office workstation prepared for QAVRIN digital engineering"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="section"
          id="questions"
          style={{ '--h': 1, '--hm': 2 }}
          aria-labelledby="questions-h"
        >
          <div className="wrap grid">
            <div className="span-5">
              <div className="section-head">
                <h2 id="questions-h">
                  Questions.{' '}
                  <span className="muted">Hosting, color tokens, and brand scope.</span>
                </h2>
              </div>
              <p className="lead-copy">
                Every engagement starts with written brand constraints, clear milestones, and full
                ownership of source assets.
              </p>
              <p style={{ marginTop: 'var(--s-5)' }}>
                <a className="link" href="#project-brief">
                  Send a project brief
                </a>
              </p>
              <div className="faq-avatar-grid">
                {STUDIO_AVATARS.map((avatar) => (
                  <div key={avatar.id} className="faq-avatar-tile">
                    <img
                      src={avatar.src}
                      width={300}
                      height={300}
                      alt={avatar.alt}
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="span-6 start-7">
              <div className="faq">
                {STUDIO_FAQS.map((item) => (
                  <div key={item.question} className="faq__item">
                    <h3>{item.question}</h3>
                    <p>{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          ref={briefSectionRef}
          className="section ground-surface"
          id="project-brief"
          style={{ '--h': 1, '--hm': 2 }}
          aria-labelledby="brief-h"
        >
          <div className="wrap grid">
            <div className="span-5">
              <div className="section-head">
                <h2 id="brief-h">
                  Start a studio project.{' '}
                  <span className="muted">Send scope and target schedule.</span>
                </h2>
              </div>
              <p className="lead-copy">
                Share the product or brand you are launching. We reply within two business days with
                a proposed build structure and schedule.
              </p>
              <div className="brief-photo">
                <img
                  src="/media/studio-workspace-1200.jpg"
                  srcSet="/media/studio-workspace-640.jpg 640w, /media/studio-workspace-1200.jpg 1200w"
                  sizes="(max-width: 1023px) 100vw, 519px"
                  width={1200}
                  height={822}
                  alt="Natural outdoor studio worktable with wooden notebook and laptop"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="span-6 start-7">
              <form
                className="form"
                action="mailto:hello@qavrin.example"
                method="post"
                encType="text/plain"
                noValidate
                onSubmit={handleBriefSubmit}
              >
                <div className="form__grid-2">
                  <div className="field">
                    <label htmlFor="brief-name">Your name</label>
                    <input
                      id="brief-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      aria-invalid={errors.name ? 'true' : undefined}
                      aria-describedby={errors.name ? 'err-name' : undefined}
                    />
                    {errors.name && (
                      <p className="field__error" id="err-name">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="brief-email">Email address</label>
                    <input
                      id="brief-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={errors.email ? 'true' : undefined}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                    />
                    {errors.email && (
                      <p className="field__error" id="err-email">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="brief-scope">Project discipline</label>
                  <select
                    id="brief-scope"
                    name="scope"
                    value={scope}
                    onChange={(e) => setScope(e.target.value)}
                  >
                    <option value="Brand Identity & Web Build">Brand Identity &amp; Web Build</option>
                    <option value="Website Design & React Frontend">
                      Website Design &amp; React Frontend
                    </option>
                    <option value="Mobile App Design & UI/UX">Mobile App Design &amp; UI/UX</option>
                    <option value="Digital Motion & Launch Assets">
                      Digital Motion &amp; Launch Assets
                    </option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="brief-summary">Project goals and timeline</label>
                  <textarea
                    id="brief-summary"
                    name="summary"
                    rows={4}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    aria-invalid={errors.summary ? 'true' : undefined}
                    aria-describedby={errors.summary ? 'err-summary' : undefined}
                  />
                  {errors.summary && (
                    <p className="field__error" id="err-summary">
                      {errors.summary}
                    </p>
                  )}
                </div>

                <div>
                  <button type="submit" className="btn btn--primary">
                    Start a project
                    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                      <path className="m-arrow__stem" d="M1 6h8" />
                      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                    </svg>
                  </button>
                </div>

                <p className="form__status" role="status" aria-live="polite">
                  {formStatus || 'Static inquiry handoff — opens your mail application.'}
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer
        ref={footerRef}
        className="footer closing ground-inverse"
        id="contact"
        aria-labelledby="close-h"
      >
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">Build your next product with QAVRIN.</h2>
              <p className="t-small muted">
                Brand identity, web architecture, mobile apps, and studio motion.
              </p>
            </div>
            <a className="btn btn--primary btn--xl" href="#project-brief">
              Start a project
              <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                <path className="m-arrow__stem" d="M1 6h8" />
                <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
              </svg>
            </a>
          </div>

          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-5">
                <a className="nav__logo" href="#top">
                  <QavrinLogo variant="beige" size={28} />
                  <span className="nav__logo-text">QAVRIN</span>
                </a>
                <p className="footer__brand-desc">
                  Creative technology studio pronounced KAV-rin. Proposed brand identity pending
                  formal registration.
                </p>
              </div>

              <div className="span-2 start-7 footer__col">
                <h3>Services</h3>
                <ul>
                  <li>
                    <a href="#services">Services</a>
                  </li>
                  <li>
                    <a href="#services">Web engineering</a>
                  </li>
                  <li>
                    <a href="#services">Mobile UI/UX</a>
                  </li>
                </ul>
              </div>

              <div className="span-2 footer__col">
                <h3>Work</h3>
                <ul>
                  <li>
                    <a href="#work">Work</a>
                  </li>
                  <li>
                    <a href="#motion">Motion</a>
                  </li>
                </ul>
              </div>

              <div className="span-2 footer__col">
                <h3>Process</h3>
                <ul>
                  <li>
                    <a href="#process">Process</a>
                  </li>
                  <li>
                    <a href="#process">Architecture</a>
                  </li>
                </ul>
              </div>

              <div className="span-2 footer__col">
                <h3>Contact</h3>
                <ul>
                  <li>
                    <a href="#questions">Questions</a>
                  </li>
                  <li>
                    <a href="#project-brief">Project brief</a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="footer__legal">
              <span>&copy; 2026 QAVRIN Studio</span>
              <details className="credits">
                <summary>Photographs via Unsplash</summary>
                <p>
                  Studio hardware, workspace, and MacBook photography curated under Unsplash License.
                </p>
              </details>
            </div>
          </div>
        </div>
      </footer>

      <nav
        className="actionbar"
        aria-label="Quick project action"
        data-bar={showPhoneBar ? 'shown' : 'hidden'}
        inert={!showPhoneBar ? true : undefined}
      >
        <a className="btn btn--primary" href="#project-brief">
          Start a project
        </a>
      </nav>
    </>
  );
}

export default App;
