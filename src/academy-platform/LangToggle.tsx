import type { Lang } from '@/langContext';
import { useLang } from '@/useLang';

const LANGS: Lang[] = ['fr', 'en', 'es'];

/** FR / EN / ES switch shared by the public nav and the student area nav. */
export function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="academy-lang-toggle" role="group" aria-label="Language">
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={lang === l}
          className={lang === l ? 'is-active' : undefined}
          onClick={() => setLang(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
