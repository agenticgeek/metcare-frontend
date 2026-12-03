import { useEffect, useState } from 'react';
import { getMe } from '@/lib/api';
import type { Specialisation } from '@/lib/api';

const REFRESH_MS = 20_000;

/**
 * Specialisations the student has acquired, kept up to date while the page is open so a change made
 * in the admin portal shows without a reload. `access` is undefined until the first answer.
 * A disabled account gets 401/403, which `api()` already turns into a sign-out.
 */
export function useStudentAccess(): { access: Specialisation[] | undefined; failed: boolean } {
  const [access, setAccess] = useState<Specialisation[] | undefined>(undefined);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let pending = false;

    const refresh = () => {
      if (pending || document.visibilityState === 'hidden') return;
      pending = true;
      getMe()
        .then(({ data }) => {
          if (cancelled) return;
          setFailed(false);
          // Keep the same array when nothing changed, so the page does not re-render or refetch.
          setAccess((prev) => (prev?.join() === data.access.join() ? prev : data.access));
        })
        .catch(() => {
          // Only matters before the first answer; later a missed refresh is simply retried.
          if (!cancelled) setFailed(true);
        })
        .finally(() => {
          pending = false;
        });
    };

    refresh();
    const timer = window.setInterval(refresh, REFRESH_MS);
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  return { access, failed: failed && access === undefined };
}
