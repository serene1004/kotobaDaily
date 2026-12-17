import styles from '../Dashboard.module.css';

type Props = {
  size: 5 | 10;
  onSelect: (size: 5 | 10) => void;
};

export function SessionSizeSelector({ size, onSelect }: Props) {
  return (
    <div className={styles.studyOptions} role="group" aria-label="세트당 학습 단어 수">
      {([5, 10] as const).map((value) => (
        <button
          key={value}
          type="button"
          aria-pressed={size === value}
          onClick={() => onSelect(value)}
        >
          {value}개
        </button>
      ))}
    </div>
  );
}
