import type Hls from 'hls.js';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { getModulePlaybackToken, isAuthError, listModules, logout } from '@/lib/api';
import type { ModuleSummary, Specialisation } from '@/lib/api';
import { formatModuleMetaDuration } from '@/lib/formatDuration';
import { getModuleThumbnailUrl } from '@/lib/moduleThumbnail';
import { streamPlaybackIframeSrc } from '@/lib/streamEmbed';
import { clearStoredStudentProfile, firstNameFromFull, getStoredDisplayName } from '@/lib/studentDisplay';
import { getAcademyCopy } from '@/academy-platform/academyCopy';
import { LANDING_FREE_HLS_ITEMS } from '@/academy-platform/landingTestimonialVideos';
import type { Lang } from '@/langContext';
import { useLang } from '@/useLang';
import { StudentAuthNav } from './StudentAuthNav';
import { specialisationStyle } from './specialisationColors';
import { useStudentAccess } from './useStudentAccess';
import '@/academy-platform/academy.css';
import './student.css';

/** A regular API module, or one of the static "free preview" videos appended to Full Body. */
type GridModule = ModuleSummary & { manifestUrl?: string };

/** Sorts before every real API module regardless of its order_index. */
const FREE_FULL_BODY_ORDER_BASE = -1000;

/** "2:13" -> 133. Also accepts a whole number of minutes ("15 min"). */
function durationLabelToSeconds(label: string): number {
  const [minutes, seconds = 0] = label.split(':').map((part) => parseInt(part, 10));
  return Number.isFinite(minutes) && Number.isFinite(seconds) ? minutes * 60 + seconds : 0;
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
        duration_seconds: durationLabelToSeconds(video.duration),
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

/** Gesture whose cover represents a specialisation on its card; otherwise the first video's. */
const CARD_COVER_GESTURE: Partial<Record<Specialisation, number>> = {
  'full-face': 10,
};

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
            {m.manifestUrl ? `${freeBadgeLabel} · ` : ''}
            {formatModuleMetaDuration(m.duration_seconds)}
          </span>
          <span className="academy-dashboard-video-play">
            <span className="academy-dashboard-video-play-inner">
              <PlayGlyph />
            </span>
          </span>
        </div>
        <div className="academy-dashboard-video-caption">
          {m.manifestUrl ? null : <span className="student-tile-number">{m.order_index}</span>}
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
  /** Tagged with its specialisation, so a list is never shown under another tab. */
  const [loaded, setLoaded] = useState<{ type: Specialisation; items: GridModule[] } | undefined>(undefined);
  const [loadError, setLoadError] = useState<string | null>(null);
  /** Refreshes by itself when an admin changes it. The API enforces it too. */
  const { access, failed: accessFailed } = useStudentAccess();
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedType = searchParams.get('type');
  const moduleType = access?.find((type) => type === requestedType) ?? access?.[0];
  const modules = loaded && loaded.type === moduleType ? loaded.items : undefined;
  /** Count and first cover per specialisation, for the cards. Only fetched when there is a choice to make. */
  const [overview, setOverview] = useState<Partial<Record<Specialisation, { count: number; cover?: string }>>>({});
  const accessKey = access && access.length > 1 ? access.join() : '';

  const [modalModule, setModalModule] = useState<GridModule | null>(null);
  const [modalToken, setModalToken] = useState<string | null>(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);
  /** After user clicks play in the modal, mount iframe with autoplay (thumbnail stays until then). */
  const [modalPlaybackStarted, setModalPlaybackStarted] = useState(false);

  const modalReqRef = useRef(0);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const displayName = getStoredDisplayName();
  const welcome = t.portal.dashboardWelcome.replace('{{name}}', firstNameFromFull(displayName));

  useEffect(() => {
    if (!accessKey) return;
    let cancelled = false;
    listModules()
      .then(({ data }) => {
        if (cancelled) return;
        const next: Partial<Record<Specialisation, { count: number; cover?: string }>> = {};
        for (const m of [...data].sort((a, b) => a.order_index - b.order_index)) {
          const type = m.module_type as Specialisation;
          const entry = (next[type] ??= { count: 0 });
          entry.count += 1;
          entry.cover ??= getModuleThumbnailUrl(m);
          if (m.order_index === CARD_COVER_GESTURE[type]) entry.cover = getModuleThumbnailUrl(m) ?? entry.cover;
        }
        setOverview(next);
      })
      // The cards still work without counts and covers.
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [accessKey]);

  const sortedModules = useMemo(() => {
    if (modules === undefined) return [];
    const merged: GridModule[] =
      moduleType === 'full-body' ? [...modules, ...buildFreeFullBodyVideos(lang)] : modules;
    if (!merged.length) return [];
    return [...merged].sort((a, b) =>
      a.order_index !== b.order_index ? a.order_index - b.order_index : a.id.localeCompare(b.id),
    );
  }, [modules, moduleType, lang]);

  useEffect(() => {
    if (!moduleType) return;

    let cancelled = false;
    const copy = getAcademyCopy(lang);
    void (async () => {
      try {
        const res = await listModules(moduleType);
        if (!cancelled) {
          setLoaded({ type: moduleType, items: res.data });
          setLoadError(null);
        }
      } catch (err) {
        if (!cancelled) {
          if (isAuthError(err)) {
            clearStoredStudentProfile();
            navigate('/sign-in', { replace: true });
            return;
          }
          setLoaded({ type: moduleType, items: [] });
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

  /** Close the player if access to the video being watched has just been removed. */
  const modalType = modalModule?.module_type;
  useEffect(() => {
    if (modalType && access && !access.some((type) => type === modalType)) closeModal();
  }, [access, modalType]);

  async function handleLogout() {
    try {
      await logout();
    } catch {
      /* still clear local session */
    }
    clearStoredStudentProfile();
    navigate('/sign-in', { replace: true });
  }

  function handleModuleTypeChange(type: Specialisation) {
    if (type === moduleType) return;
    setSearchParams({ type }, { replace: true });
  }

  const modalPosterSrc = modalModule ? getModuleThumbnailUrl(modalModule) : undefined;
  const modalIframeSrc = modalToken
    ? streamPlaybackIframeSrc(modalToken, { autoplay: modalPlaybackStarted })
    : '';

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
        <section
          className="academy-dashboard-section"
          aria-labelledby="dashboard-welcome"
          style={specialisationStyle(moduleType)}
        >
          <header className="student-hero">
            <div>
              <h1 id="dashboard-welcome">{welcome}</h1>
              <p>{t.portal.dashboardLead}</p>
            </div>
          </header>

          {access && access.length > 1 ? (
            <div className="student-types" role="group" aria-label={t.portal.dashboardModules}>
              {access.map((type) => (
                <button
                  key={type}
                  type="button"
                  style={specialisationStyle(type)}
                  className={type === moduleType ? 'is-active' : undefined}
                  aria-pressed={type === moduleType}
                  onClick={() => handleModuleTypeChange(type)}
                >
                  {overview[type]?.cover ? (
                    <img
                      src={overview[type]?.cover}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      onError={(e) => e.currentTarget.remove()}
                    />
                  ) : null}
                  <span className="student-type-text">
                    <span className="student-type-name">{t.portal.specialisations[type]}</span>
                    {overview[type] ? (
                      <span className="student-type-count">
                        {t.portal.dashboardVideoCount.replace(
                          '{{count}}',
                          String(
                            (overview[type]?.count ?? 0) +
                              (type === 'full-body' ? LANDING_FREE_HLS_ITEMS.length : 0),
                          ),
                        )}
                      </span>
                    ) : null}
                  </span>
                </button>
              ))}
            </div>
          ) : null}

          {moduleType ? (
            <div className="student-list-head">
              <h2 id="modules-heading">{t.portal.specialisations[moduleType]}</h2>
              {sortedModules.length > 0 ? (
                <span>{t.portal.dashboardVideoCount.replace('{{count}}', String(sortedModules.length))}</span>
              ) : null}
            </div>
          ) : null}

          {access?.length !== 0 && modules === undefined && !loadError && !accessFailed ? (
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

          {loadError || accessFailed ? (
            <p className="academy-dashboard-state academy-dashboard-state--error" role="alert">
              {loadError ?? t.portal.dashboardLoadError}
            </p>
          ) : null}

          {access?.length === 0 ? (
            <p className="academy-dashboard-state">{t.portal.dashboardNoAccess}</p>
          ) : null}

          {!loadError && modules !== undefined && sortedModules.length === 0 ? (
            <p className="academy-dashboard-state">{t.portal.dashboardEmpty}</p>
          ) : null}

          {sortedModules.length > 0 ? (
            <ul
              className="academy-dashboard-grid academy-dashboard-grid--video academy-dashboard-grid--fixed-3"
              aria-labelledby="modules-heading"
            >
              {sortedModules.map((m) => (
                <DashboardModuleTile
                  key={m.id}
                  module={m}
                  onOpen={openModal}
                  watchLabel={t.portal.moduleWatch}
                  freeBadgeLabel={t.ui.freeBadge}
                />
              ))}
            </ul>
          ) : null}
        </section>
      </main>

      {modalModule ? (
        <div
          className="academy-dashboard-modal-root student-modal"
          style={specialisationStyle(moduleType)}
          role="dialog" aria-modal="true" aria-labelledby="dashboard-modal-title">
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
