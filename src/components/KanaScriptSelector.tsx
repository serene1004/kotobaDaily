import type { KanaScript } from '../data/kana';

export type KanaSelection = {
  kanaScript: KanaScript;
  onSelectScript: (script: KanaScript) => void;
};

export function KanaScriptSelector({
  kanaScript,
  onSelectScript,
  className,
  buttonClassName,
}: KanaSelection & { className: string; buttonClassName?: string }) {
  return (
    <div className={className} role="group" aria-label="문자 종류">
      {(['hiragana', 'katakana'] as const).map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={kanaScript === option}
          className={buttonClassName}
          onClick={() => onSelectScript(option)}
        >
          {option === 'hiragana' ? '히라가나' : '가타카나'}
        </button>
      ))}
    </div>
  );
}
