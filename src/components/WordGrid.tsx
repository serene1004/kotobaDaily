import { useMemo, useState } from 'react';
import type { Word } from '../types';
import { Icon } from './Icon';
import { Furigana } from './Furigana';
import { WordDetailDialog } from './WordDetailDialog';
import styles from './WordGrid.module.css';

type Props = {
  words: Word[];
  bookmarks: Word[];
  onToggleBookmark: (id: string) => void;
};

export function WordGrid({ words, bookmarks, onToggleBookmark }: Props) {
  const [selectedWord, setSelectedWord] = useState<Word | null>(null);
  const bookmarkedIds = useMemo(() => new Set(bookmarks.map(({ id }) => id)), [bookmarks]);

  return (
    <>
      <div className={styles.results}>
        {words.map((word) => {
          const isBookmarked = bookmarkedIds.has(word.id);
          return (
            <article className={styles.word} key={word.id}>
              <button
                className={styles['word-content']}
                type="button"
                onClick={() => setSelectedWord(word)}
                aria-label={`${word.jp}, 상세 정보 보기`}
              >
                <span className={styles.level}>{word.jlptLevel}</span>
                <strong>
                  <Furigana expression={word.jp} reading={word.reading} />
                </strong>
                <span className={styles.meaning}>{word.meaningKo}</span>
              </button>
              <button
                className={styles.bookmark}
                type="button"
                aria-label={isBookmarked ? '단어장에서 제거' : '단어장에 저장'}
                aria-pressed={isBookmarked}
                onClick={() => onToggleBookmark(word.id)}
              >
                <Icon name={isBookmarked ? 'bookmark' : 'bookmarkEmpty'} size={20} />
              </button>
            </article>
          );
        })}
      </div>
      {selectedWord && (
        <WordDetailDialog
          word={selectedWord}
          isBookmarked={bookmarkedIds.has(selectedWord.id)}
          onToggleBookmark={onToggleBookmark}
          onClose={() => setSelectedWord(null)}
        />
      )}
    </>
  );
}
