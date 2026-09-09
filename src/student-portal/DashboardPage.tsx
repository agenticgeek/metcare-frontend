import type Hls from 'hls.js';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getModulePlaybackToken, isAuthError, listModules, logout } from '@/lib/api';
import type { ModuleSummary } from '@/lib/api';
import { formatModuleMetaDuration } from '@/lib/formatDuration';
import { getModuleThumbnailUrl } from '@/lib/moduleThumbnail';
import { streamPlaybackIframeSrc } from '@/lib/streamEmbed';
import { clearStoredStudentProfile, firstNameFromFull, getStoredDisplayName } from '@/lib/studentDisplay';
import { getAcademyCopy } from '@/academy-platform/academyCopy';
import { LANDING_FREE_HLS_ITEMS } from '@/academy-platform/landingTestimonialVideos';
import type { Lang } from '@/langContext';
import { useLang } from '@/useLang';
import { StudentAuthNav } from './StudentAuthNav';
import '@/academy-platform/academy.css';

/** A regular API module, or one of the static "free preview" videos appended to Full Body. */
type GridModule = ModuleSummary & { manifestUrl?: string };

/** Sorts before every real API module regardless of its order_index. */
const FREE_FULL_BODY_ORDER_BASE = -1000;

function minutesLabelToSeconds(label: string): number {
  const n = parseInt(label, 10);
  return Number.isFinite(n) ? n * 60 : 0;
}

/** The "Free videos" clips (see AcademyLandingPage) also surfaced as Full Body tiles. */
function buildFreeFullBodyVideos(lang: Lang): GridModule[] {
  const copy = getAcademyCopy(lang);
  return copy.freeVideos.modules
    .map((video, i) => {
      const stream = LANDING_FREE_HLS_ITEMS[i];
      if (!stream) return null;
      const m: GridModule = {
        id: `free-video-${i}`,
        order_index: FREE_FULL_BODY_ORDER_BASE + i,
        title: video.title,
        description: video.description,
        duration_seconds: minutesLabelToSeconds(video.duration),
        poster_url: stream.posterUrl,
        manifestUrl: stream.manifestUrl,
      };
      return m;
    })
    .filter((m): m is GridModule => m !== null);
}

/** Plays a Cloudflare Stream HLS manifest directly (no signed token needed) — mirrors AcademyLandingPage's player. */
function FullBodyHlsVideo({ manifestUrl }: { manifestUrl: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = manifestUrl;
      void video.play().catch(() => {});
      return () => {
        video.pause();
        video.removeAttribute('src');
        video.load();
      };
    }

    let cancelled = false;
    void import('hls.js').then(({ default: HlsCtor }) => {
      if (cancelled || !videoRef.current) return;
      if (!HlsCtor.isSupported()) return;
      const hls = new HlsCtor({ enableWorker: true });
      hlsRef.current = hls;
      hls.loadSource(manifestUrl);
      hls.attachMedia(video);
      hls.on(HlsCtor.Events.MANIFEST_PARSED, () => {
        void video.play().catch(() => {});
      });
    });

    return () => {
      cancelled = true;
      hlsRef.current?.destroy();
      hlsRef.current = null;
      const v = videoRef.current;
      if (v) {
        v.pause();
        v.removeAttribute('src');
        v.load();
      }
    };
  }, [manifestUrl]);

  return <video ref={videoRef} className="academy-testimonial-modal-native" controls autoPlay playsInline />;
}

function PlayGlyph() {
  return (
    <svg className="academy-dashboard-play-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <polygon points="8,5 19,12 8,19" fill="currentColor" />
    </svg>
  );
}

/** Shimmer in the thumb until the poster finishes loading (cached images handled via `complete`). */
function DashboardTilePoster({ src }: { src: string }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [src]);

  useEffect(() => {
    const el = imgRef.current;
    if (el?.complete && el.naturalHeight > 0) {
      setLoaded(true);
    }
  }, [src]);

  if (failed) return null;

  return (
    <>
      <span
        className={
          loaded
            ? 'academy-dashboard-video-thumb-skeleton academy-dashboard-video-thumb-skeleton--done'
            : 'academy-dashboard-video-thumb-skeleton'
        }
        aria-hidden="true"
      />
      <img
        ref={imgRef}
        className={loaded ? 'academy-dashboard-video-poster academy-dashboard-video-poster--loaded' : 'academy-dashboard-video-poster'}
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      />
    </>
  );
}

const MODULES_PAGE_SIZE = 6;

function DashboardModuleTile({
  module: m,
  onOpen,
  watchLabel,
  freeBadgeLabel,
}: {
  module: GridModule;
  onOpen: (m: GridModule) => void;
  watchLabel: string;
  freeBadgeLabel: string;
}) {
  const thumb = getModuleThumbnailUrl(m);
  return (
    <li>
      <button
        type="button"
        className="academy-dashboard-video-tile"
        onClick={() => onOpen(m)}
        aria-label={`${watchLabel}: ${m.title}`}
      >
        <div className="academy-dashboard-video-thumb">
          {thumb ? <DashboardTilePoster src={thumb} /> : null}
          <span className="academy-dashboard-video-meta">
            {m.manifestUrl ? freeBadgeLabel : `#${m.order_index}`} · {formatModuleMetaDuration(m.duration_seconds)}
          </span>
          <span className="academy-dashboard-video-play">
            <span className="academy-dashboard-video-play-inner">
              <PlayGlyph />
            </span>
          </span>
        </div>
        <div className="academy-dashboard-video-caption">
          <h3>{m.title}</h3>
        </div>
      </button>
    </li>
  );
}

export default function DashboardPage() {
  const { lang } = useLang();
  const t = getAcademyCopy(lang);
  const navigate = useNavigate();
  const [modules, setModules] = useState<GridModule[] | undefined>(undefined);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [moduleType, setModuleType] = useState<'full-body' | 'nurse-360'>('full-body');

  const [modalModule, setModalModule] = useState<GridModule | null>(null);
  const [modalToken, setModalToken] = useState<string | null>(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);
  /** After user clicks play in the modal, mount iframe with autoplay (thumbnail stays until then). */
  const [modalPlaybackStarted, setModalPlaybackStarted] = useState(false);

  const modalReqRef = useRef(0);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [modulesPage, setModulesPage] = useState(0);

  const displayName = getStoredDisplayName();
  const welcome = t.portal.dashboardWelcome.replace('{{name}}', firstNameFromFull(displayName));

  const sortedModules = useMemo(() => {
    if (modules === undefined) return [];
    const merged: GridModule[] =
      moduleType === 'full-body' ? [...modules, ...buildFreeFullBodyVideos(lang)] : modules;
    if (!merged.length) return [];
    return [...merged].sort((a, b) =>
      a.order_index !== b.order_index ? a.order_index - b.order_index : a.id.localeCompare(b.id),
    );
  }, [modules, moduleType, lang]);

  const modulesTotalPages =
    sortedModules.length === 0 ? 0 : Math.ceil(sortedModules.length / MODULES_PAGE_SIZE);
  const clampedModulesPage =
    modulesTotalPages === 0 ? 0 : Math.min(modulesPage, modulesTotalPages - 1);
  const pagedModules = useMemo(
    () =>
      sortedModules.slice(
        clampedModulesPage * MODULES_PAGE_SIZE,
        (clampedModulesPage + 1) * MODULES_PAGE_SIZE,
      ),
    [sortedModules, clampedModulesPage],
  );

  useEffect(() => {
    setModulesPage(0);
  }, [modules]);

  useEffect(() => {
    if (modulesTotalPages === 0) return;
    setModulesPage((p) => Math.min(p, modulesTotalPages - 1));
  }, [modulesTotalPages]);

  useEffect(() => {
    if (moduleType === 'nurse-360') {
      // Nurse 360 videos are temporarily hidden; show the empty state instead of fetching modules.
      setModules([]);
      setLoadError(null);
      return;
    }

    let cancelled = false;
    const copy = getAcademyCopy(lang);
    void (async () => {
      try {
        const res = await listModules(moduleType);
        if (!cancelled) {
          setModules(res.data);
          setLoadError(null);
        }
      } catch (err) {
        if (!cancelled) {
          if (isAuthError(err)) {
            clearStoredStudentProfile();
            navigate('/sign-in', { replace: true });
            return;
          }
          setModules([]);
          setLoadError(copy.portal.dashboardLoadError);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [lang, navigate, moduleType]);

  function closeModal() {
    modalReqRef.current += 1;
    setModalModule(null);
    setModalToken(null);
    setModalError(null);
    setModalLoading(false);
    setModalPlaybackStarted(false);
  }

  function openModal(m: GridModule) {
    const req = ++modalReqRef.current;
    setModalModule(m);
    setModalToken(null);
    setModalError(null);
    setModalPlaybackStarted(false);

    if (m.manifestUrl) {
      // Free preview video: plays directly from its manifest, no backend playback token needed.
      setModalLoading(false);
      return;
    }

    setModalLoading(true);
    void getModulePlaybackToken(m.id)
      .then((res) => {
        if (modalReqRef.current !== req) return;
        setModalToken(res.data.token);
      })
      .catch((err: unknown) => {
        if (modalReqRef.current !== req) return;
        if (isAuthError(err)) {
          clearStoredStudentProfile();
          navigate('/sign-in', { replace: true });
          return;
        }
        setModalError(t.portal.moduleOpenError);
      })
      .finally(() => {
        if (modalReqRef.current !== req) return;
        setModalLoading(false);
      });
  }

  useEffect(() => {
    if (!modalModule) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalModule]);

  useEffect(() => {
    if (modalModule) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [modalModule]);

  useEffect(() => {
    if (modalModule) {
      queueMicrotask(() => closeBtnRef.current?.focus());
    }
  }, [modalModule]);

  async function handleLogout() {
    try {
      await logout();
    } catch {
      /* still clear local session */
    }
    clearStoredStudentProfile();
    navigate('/sign-in', { replace: true });
  }

  function handleModuleTypeChange(type: 'full-body' | 'nurse-360') {
    setModuleType(type);
  }

  const modalPosterSrc = modalModule ? getModuleThumbnailUrl(modalModule) : undefined;
  const modalIframeSrc = modalToken
    ? streamPlaybackIframeSrc(modalToken, { autoplay: modalPlaybackStarted })
    : '';

  const paginationPageLabel = t.portal.dashboardPaginationPage
    .replace('{{current}}', String(clampedModulesPage + 1))
    .replace('{{total}}', String(modulesTotalPages));

  return (
    <div className="academy-page academy-auth-page">
      <StudentAuthNav
        active="none"
        rightSlot={
          <button type="button" className="academy-btn academy-btn-ghost" onClick={handleLogout}>
            {t.portal.dashboardLogout}
          </button>
        }
      />
      <main className="academy-auth-main academy-dashboard-main">
        <section className="academy-dashboard-section" aria-labelledby="dashboard-welcome">
          <header className="academy-dashboard-hero">
            <p className="academy-dashboard-kicker">{t.portal.studentArea}</p>
            <h1 id="dashboard-welcome" className="academy-dashboard-title">
              {welcome}
            </h1>
          </header>

          <div className="academy-dashboard-modules-head">
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div
                style={{
                  display: 'inline-flex',
                  borderRadius: '6px',
                  border: '1px solid #ddd',
                  backgroundColor: '#f5f5f5',
                  padding: '4px',
                }}
              >
                <button
                  type="button"
                  onClick={() => handleModuleTypeChange('full-body')}
                  style={{
                    padding: '10px 16px',
                    border: 'none',
                    backgroundColor: moduleType === 'full-body' ? '#fff' : 'transparent',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: moduleType === 'full-body' ? '600' : '500',
                    color: moduleType === 'full-body' ? '#000' : '#666',
                    transition: 'all 0.2s ease',
                    boxShadow: moduleType === 'full-body' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                  }}
                >
                  Modules Full Body
                </button>
                <button
                  type="button"
                  onClick={() => handleModuleTypeChange('nurse-360')}
                  style={{
                    padding: '10px 16px',
                    border: 'none',
                    backgroundColor: moduleType === 'nurse-360' ? '#fff' : 'transparent',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: moduleType === 'nurse-360' ? '600' : '500',
                    color: moduleType === 'nurse-360' ? '#000' : '#666',
                    transition: 'all 0.2s ease',
                    boxShadow: moduleType === 'nurse-360' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                  }}
                >
                  Module Nurse 360
                </button>
              </div>
            </div>
            {sortedModules.length > 0 ? (
              <span className="academy-dashboard-count" aria-hidden="true">
                {sortedModules.length}
              </span>
            ) : null}
          </div>

          {modules === undefined && !loadError ? (
            <ul
              className="academy-dashboard-grid academy-dashboard-grid--video academy-dashboard-grid--fixed-3 academy-dashboard-grid--skeleton"
              aria-busy="true"
              aria-live="polite"
              aria-label={t.portal.loading}
            >
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <li key={i}>
                  <div className="academy-dashboard-skeleton-video" />
                </li>
              ))}
            </ul>
          ) : null}

          {loadError ? (
            <p className="academy-dashboard-state academy-dashboard-state--error" role="alert">
              {loadError}
            </p>
          ) : null}

          {!loadError && modules !== undefined && sortedModules.length === 0 ? (
            <p className="academy-dashboard-state">{t.portal.dashboardEmpty}</p>
          ) : null}

          {sortedModules.length > 0 ? (
            <>
              <ul
                className="academy-dashboard-grid academy-dashboard-grid--video academy-dashboard-grid--fixed-3"
                aria-labelledby="modules-heading"
              >
                {pagedModules.map((m) => (
                  <DashboardModuleTile
                    key={m.id}
                    module={m}
                    onOpen={openModal}
                    watchLabel={t.portal.moduleWatch}
                    freeBadgeLabel={t.ui.freeBadge}
                  />
                ))}
              </ul>
              {modulesTotalPages > 1 ? (
                <nav className="academy-dashboard-pagination" aria-label={t.portal.dashboardPaginationAria}>
                  <button
                    type="button"
                    className="academy-btn academy-btn-ghost"
                    disabled={clampedModulesPage <= 0}
                    onClick={() => setModulesPage(Math.max(0, clampedModulesPage - 1))}
                  >
                    {t.portal.dashboardPaginationPrev}
                  </button>
                  <p className="academy-dashboard-pagination-status">{paginationPageLabel}</p>
                  <button
                    type="button"
                    className="academy-btn academy-btn-ghost"
                    disabled={clampedModulesPage >= modulesTotalPages - 1}
                    onClick={() =>
                      setModulesPage(Math.min(modulesTotalPages - 1, clampedModulesPage + 1))
                    }
                  >
                    {t.portal.dashboardPaginationNext}
                  </button>
                </nav>
              ) : null}
            </>
          ) : null}
        </section>
      </main>

      {modalModule ? (
        <div className="academy-dashboard-modal-root" role="dialog" aria-modal="true" aria-labelledby="dashboard-modal-title">
          <div className="academy-dashboard-modal-backdrop" aria-hidden="true" onClick={closeModal} />
          <div className="academy-dashboard-modal-panel">
            <div className="academy-dashboard-modal-head">
              <h2 id="dashboard-modal-title" className="academy-dashboard-modal-title">
                {modalModule.title}
              </h2>
              <button
                ref={closeBtnRef}
                type="button"
                className="academy-dashboard-modal-close"
                onClick={closeModal}
                aria-label={t.portal.dashboardModalClose}
              >
                ×
              </button>
            </div>
            <div className="academy-dashboard-modal-video">
              {modalError ? (
                <p className="academy-dashboard-modal-error" role="alert">
                  {modalError}
                </p>
              ) : null}

              {!modalError && !modalPlaybackStarted ? (
                <>
                  {modalPosterSrc ? (
                    <img
                      className="academy-dashboard-modal-poster"
                      src={modalPosterSrc}
                      alt=""
                      onError={(e) => {
                        e.currentTarget.remove();
                      }}
                    />
                  ) : null}
                  {!modalPosterSrc && modalLoading ? (
                    <div className="academy-dashboard-modal-loading" aria-busy="true" aria-live="polite" />
                  ) : null}
                  {!modalPosterSrc && !modalLoading && (modalIframeSrc || modalModule.manifestUrl) ? (
                    <div className="academy-dashboard-modal-poster-fallback" aria-hidden="true" />
                  ) : null}
                  {!modalLoading && (modalIframeSrc || modalModule.manifestUrl) ? (
                    <button
                      type="button"
                      className="academy-dashboard-modal-play-overlay"
                      onClick={() => setModalPlaybackStarted(true)}
                      aria-label={t.portal.moduleWatch}
                    >
                      <span className="academy-dashboard-modal-play-disc">
                        <span className="academy-dashboard-video-play-inner">
                          <PlayGlyph />
                        </span>
                      </span>
                    </button>
                  ) : null}
                </>
              ) : null}

              {!modalError && modalPlaybackStarted && modalIframeSrc ? (
                <iframe
                  title={modalModule.title}
                  src={modalIframeSrc}
                  allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
                  allowFullScreen
                />
              ) : null}

              {!modalError && modalPlaybackStarted && modalModule.manifestUrl ? (
                <FullBodyHlsVideo key={modalModule.manifestUrl} manifestUrl={modalModule.manifestUrl} />
              ) : null}
            </div>
            {!modalModule.manifestUrl ? (
              <div className="academy-dashboard-modal-foot">
                <Link
                  to={`/dashboard/module/${encodeURIComponent(modalModule.id)}`}
                  className="academy-dashboard-modal-full-link"
                  onClick={closeModal}
                >
                  {t.portal.dashboardOpenFullPlayer}
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
