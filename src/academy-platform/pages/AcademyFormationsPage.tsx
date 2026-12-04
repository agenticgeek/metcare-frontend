import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { AcademyNav } from '../AcademyNav';
import { getAcademyCopy } from '../academyCopy';
import { useAcademyNavSession } from '../useAcademyNavSession';
import { useScrollToHash } from '../useScrollToHash';
import { useLang } from '../../useLang';
import '../academy.css';

const revealEase = [0.22, 1, 0.36, 1] as const;
const revealViewport = { once: true, amount: 0.22 } as const;

function cardReveal(delay = 0) {
  return {
    initial: { opacity: 0, y: 26 },
    whileInView: { opacity: 1, y: 0 },
    viewport: revealViewport,
    transition: { duration: 0.6, delay, ease: revealEase },
  };
}

function IconAccount() {
  return (
    <svg className="academy-formations-step-icon" viewBox="0 0 40 40" aria-hidden="true">
      <rect x="6" y="6" width="28" height="28" rx="8" fill="rgba(106, 136, 164, 0.12)" />
      <circle cx="20" cy="16" r="5" fill="var(--cherry)" opacity="0.85" />
      <path
        d="M12 29c1.2-3.2 3.8-5 8-5s6.8 1.8 8 5"
        fill="none"
        stroke="var(--cherry)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconVideo() {
  return (
    <svg className="academy-formations-step-icon" viewBox="0 0 40 40" aria-hidden="true">
      <rect x="6" y="6" width="28" height="28" rx="8" fill="rgba(106, 136, 164, 0.12)" />
      <rect x="11" y="14" width="18" height="12" rx="2" fill="none" stroke="var(--cherry)" strokeWidth="1.4" />
      <path d="M26 17l4-2v10l-4-2" fill="var(--cherry)" opacity="0.85" />
    </svg>
  );
}

function IconCert() {
  return (
    <svg className="academy-formations-step-icon" viewBox="0 0 40 40" aria-hidden="true">
      <rect x="6" y="6" width="28" height="28" rx="8" fill="rgba(106, 136, 164, 0.12)" />
      <path
        d="M13 18l5 5 9-9"
        fill="none"
        stroke="var(--cherry)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="12" y="26" width="16" height="3" rx="1" fill="var(--silver)" opacity="0.5" />
    </svg>
  );
}

/** 34 s montage with one shot from each specialisation, one file per language (public/academy). */
function TeaserVideo({ lang, label }: { lang: string; label: string }) {
  const file = ['fr', 'en', 'es'].includes(lang) ? lang : 'fr';
  return (
    <div className="academy-formations-teaser">
      <video
        key={file}
        src={`/academy/met-academy-teaser-${file}.mp4`}
        poster={`/academy/met-academy-teaser-${file}.jpg`}
        aria-label={label}
        autoPlay
        muted
        loop
        playsInline
        controls
        preload="metadata"
      />
    </div>
  );
}

const stepIcons = [IconAccount, IconVideo, IconCert];

export default function AcademyFormationsPage() {
  const { lang } = useLang();
  const t = getAcademyCopy(lang);
  const p = t.formationsPage;
  const { authed } = useAcademyNavSession();
  useScrollToHash();

  return (
    <div className="academy-page academy-formations-page" id="top">
      <AcademyNav t={t} />

      <main className="academy-formations-main">
        <header className="academy-formations-hero">
          <motion.h1 {...cardReveal(0)}>{p.title}</motion.h1>
          <motion.p className="academy-formations-lead" {...cardReveal(0.06)}>
            {p.lead1}
          </motion.p>
          <motion.p className="academy-formations-lead academy-formations-lead-secondary" {...cardReveal(0.1)}>
            {p.lead2}
          </motion.p>
        </header>

        <div className="academy-formations-divider" aria-hidden="true" />

        <motion.section id="teaser" className="academy-formations-teaser-wrap" {...cardReveal(0.08)}>
          <TeaserVideo lang={lang} label={p.cardTitle} />
          <div className="academy-formations-card">
            <h2>{p.cardTitle}</h2>
            <p>{p.cardBody}</p>
            {!authed ? (
              <Link className="academy-btn academy-btn-primary" to="/sign-in">
                {p.cardCta}
              </Link>
            ) : null}
          </div>
        </motion.section>

        <motion.section className="academy-formations-how" {...cardReveal(0)}>
          <h2 className="academy-formations-how-title">{p.howTitle}</h2>
          <div className="academy-formations-steps">
            {p.howSteps.map((step, i) => {
              const Icon = stepIcons[i] ?? IconAccount;
              return (
                <motion.div
                  key={step.title}
                  className="academy-formations-step"
                  {...cardReveal(0.08 + i * 0.06)}
                >
                  <div className="academy-formations-step-icon-wrap">
                    <Icon />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </motion.div>
              );
            })}
          </div>
          {!authed ? (
            <div className="academy-formations-how-ctas">
              <Link className="academy-btn academy-btn-primary" to="/sign-in">
                {p.howCtaPrimary}
              </Link>
              <Link className="academy-formations-learn-more" to="/academy#training">
                {p.howLearnMore}
              </Link>
            </div>
          ) : null}
        </motion.section>
      </main>

      <footer className="academy-footer academy-formations-footer">
        <p>{t.ui.footerCopyright}</p>
      </footer>
    </div>
  );
}
