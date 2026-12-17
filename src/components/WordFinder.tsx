import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './Icon';
import { WordGrid } from './WordGrid';
import type { Word } from '../types';
import styles from './WordFinder.module.css';

type Props = {
  bookmarksOnly: boolean;
  words: Word[];
  bookmarks: Word[];
  loading: boolean;
  failedLevels: ('N5' | 'N4' | 'N3')[];
  onToggleBookmark: (id: string) => void;
};

export function WordFinder({
  bookmarksOnly,
  words,
  bookmarks,
  loading,
  failedLevels,
  onToggleBookmark,
}: Props) {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<'all' | 'bookmarks'>(bookmarksOnly ? 'bookmarks' : 'all');
  const [level, setLevel] = useState<'all' | 'N5' | 'N4' | 'N3'>('all');
  const [visibleCount, setVisibleCount] = useState(40);
  const [showGoTop, setShowGoTop] = useState(false);
  const results = useMemo(() => {
    const search = query.trim().toLocaleLowerCase();
    return (scope === 'bookmarks' ? bookmarks : words).filter(
      (word) =>
        (level === 'all' || word.jlptLevel === level) &&
        (!search ||
          [word.jp, word.reading, word.meaningKo, word.meaningEn]
            .filter(Boolean)
            .some((value) => value!.toLocaleLowerCase().includes(search))),
    );
  }, [bookmarks, level, query, scope, words]);
  const failedLevelsInScope =
    level === 'all' ? failedLevels : failedLevels.filter((failedLevel) => failedLevel === level);
  const warningLevels = bookmarksOnly ? failedLevels : failedLevelsInScope;
  useEffect(() => setVisibleCount(40), [level, query, scope]);
  useEffect(() => {
    const updateVisibility = () => setShowGoTop(window.scrollY > 450);
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  return (
    <section>
      <div className="page-heading">
        <p className="eyebrow">{bookmarksOnly ? 'SAVED WORDS' : 'JLPT DICTIONARY'}</p>
        <h1>{bookmarksOnly ? '단어장' : 'JLPT 사전'}</h1>
        <p>
          {bookmarksOnly
            ? '저장한 단어를 레벨별로 모아 보세요.'
            : '표기, 읽는 법, 한국어 뜻으로 단어를 찾아보세요.'}
        </p>
      </div>
      <section className={styles.dictionary} aria-label="단어 검색과 검색 결과">
        <div className={styles.tools}>
          <label className={styles.search} htmlFor="word-search">
            <Icon name="search" size={19} />
            <input
              type="search"
              id="word-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="단어·뜻 검색"
              aria-label="단어 또는 뜻 검색"
            />
          </label>
          <label className={styles.levelFilter} htmlFor="word-level">
            <select
              id="word-level"
              aria-label="레벨"
              value={level}
              onChange={(event) => setLevel(event.target.value as 'all' | 'N5' | 'N4' | 'N3')}
            >
              <option value="all">전체 레벨</option>
              <option value="N5">N5</option>
              <option value="N4">N4</option>
              <option value="N3">N3</option>
            </select>
            <Icon name="chevronDown" size={16} />
          </label>
        </div>
        <div className={styles.resultHeader}>
          <p className={styles.count} aria-live="polite">
            {bookmarksOnly
              ? `${failedLevels.length ? '불러온' : '전체'} ${bookmarks.length}개 중 ${results.length}개`
              : `${results.length}개 단어`}
          </p>
          {!bookmarksOnly && (
            <div className={styles.scope} role="group" aria-label="검색 범위">
              <button
                type="button"
                className="button-option"
                aria-pressed={scope === 'all'}
                onClick={() => setScope('all')}
              >
                전체 단어
              </button>
              <button
                type="button"
                className="button-option"
                aria-pressed={scope === 'bookmarks'}
                onClick={() => setScope('bookmarks')}
              >
                단어장만
              </button>
            </div>
          )}
        </div>
        {!loading && warningLevels.length > 0 && (
          <p className={styles.warning} role="status">
            {warningLevels.join(', ')} 단어 데이터를 불러오지 못했어요. 해당 레벨의 검색 결과가 빠져
            있어요.
          </p>
        )}
        {loading ? (
          <p className={styles.empty} role="status">
            단어 데이터를 불러오는 중이에요.
          </p>
        ) : (
          <WordGrid
            words={results.slice(0, visibleCount)}
            bookmarks={bookmarks}
            onToggleBookmark={onToggleBookmark}
          />
        )}
        {!loading && !results.length && (
          <p className={styles.empty}>
            {failedLevelsInScope.length > 0 && (level !== 'all' || failedLevels.length === 3)
              ? '단어를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.'
              : scope === 'bookmarks' && !bookmarks.length
                ? failedLevels.length
                  ? '불러온 레벨에는 단어장에 저장한 단어가 없어요.'
                  : '단어장에 저장한 단어가 없어요.'
                : '검색 결과가 없어요.'}
            {bookmarksOnly && !bookmarks.length && (
              <Link className="button-secondary" to="/words">
                사전에서 단어 찾기
              </Link>
            )}
          </p>
        )}
        {results.length > visibleCount && (
          <button
            className={`${styles.more} button-secondary`}
            type="button"
            onClick={() => setVisibleCount((count) => count + 40)}
          >
            <Icon name="chevronDown" size={19} />
            <span>
              <strong>단어 더 보기</strong>
              <small>최대 40개씩 · {results.length - visibleCount}개 남음</small>
            </span>
          </button>
        )}
      </section>
      {showGoTop && (
        <button
          className={`${styles.goTop} button-secondary`}
          type="button"
          aria-label="페이지 맨 위로"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                ? 'auto'
                : 'smooth',
            })
          }
        >
          <Icon name="arrowUp" size={18} />맨 위로
        </button>
      )}
    </section>
  );
}
