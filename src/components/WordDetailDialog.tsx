import { Dialog } from './Dialog';
import { Icon } from './Icon';
import { Furigana } from './Furigana';
import type { Word } from '../types';
import styles from './WordDetailDialog.module.css';

type Props = {
  word: Word;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  onClose: () => void;
};

export function WordDetailDialog({ word, isBookmarked, onToggleBookmark, onClose }: Props) {
  return (
    <Dialog
      titleId="word-detail-title"
      onDismiss={onClose}
      header={
        <>
          <div className={styles.header}>
            <span className={styles.level}>{word.jlptLevel ?? 'JLPT'}</span>
            <button
              className={styles.close}
              type="button"
              aria-label="상세 정보 닫기"
              onClick={onClose}
            >
              <Icon name="close" size={20} />
            </button>
          </div>
          <div className={styles.word}>
            <h2 id="word-detail-title">
              <Furigana expression={word.jp} reading={word.reading} />
            </h2>
          </div>
        </>
      }
      actions={
        <>
          <button
            className="button-option"
            type="button"
            aria-pressed={isBookmarked}
            onClick={() => onToggleBookmark(word.id)}
          >
            <Icon name={isBookmarked ? 'bookmark' : 'bookmarkEmpty'} size={20} />
            {isBookmarked ? '단어장에서 제거' : '단어장에 저장'}
          </button>
          <a
            className="button-secondary"
            href={`https://jisho.org/search/${encodeURIComponent(word.jp)}`}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="book" size={17} /> 사전에서 더 보기
          </a>
        </>
      }
    >
      <dl className={styles.details}>
        <div>
          <dt>뜻</dt>
          <dd>{word.meaningKo}</dd>
        </div>
        {word.meaningEn && (
          <div>
            <dt>영어 뜻</dt>
            <dd>{word.meaningEn}</dd>
          </div>
        )}
        {word.partOfSpeech && (
          <div>
            <dt>품사</dt>
            <dd>{word.partOfSpeech}</dd>
          </div>
        )}
      </dl>
      {word.example && (
        <div className={styles.example}>
          <h3>예문</h3>
          <p className={styles.exampleJapanese}>
            {word.example.reading ? (
              <Furigana expression={word.example.japanese} reading={word.example.reading} />
            ) : (
              word.example.japanese
            )}
          </p>
          <p>{word.example.korean}</p>
        </div>
      )}
    </Dialog>
  );
}
