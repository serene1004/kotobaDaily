import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { shuffle } from '../lib/study';
import type { Word } from '../types';
import { StudySession } from './StudySession';
import appStyles from '../App.module.css';
import styles from './WordFinder.module.css';

type Props = {
  size: 5 | 10;
  bookmarks: Word[];
  onToggleBookmark: (id: string) => void;
  onRemoveBookmark: (id: string) => void;
};

export function BookmarkStudy({ size, bookmarks, onToggleBookmark, onRemoveBookmark }: Props) {
  const [reviewOrder, setReviewOrder] = useState<Word[]>([]);
  const [index, setIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const initialized = useRef(false);
  const navigate = useNavigate();
  const word = reviewOrder[index];

  useEffect(() => {
    if (initialized.current || !bookmarks.length) return;
    setReviewOrder(shuffle(bookmarks).slice(0, size));
    initialized.current = true;
  }, [bookmarks, size]);

  return (
    <section>
      <div className="page-heading">
        <p className="eyebrow">SAVED WORDS</p>
        <h1>단어장 학습</h1>
        <p>단어장에 저장한 단어의 뜻을 떠올리고 답을 확인해 보세요.</p>
      </div>
      {word ? (
        <StudySession
          word={word}
          progress={index}
          total={reviewOrder.length}
          onAnswer={(correct) => {
            if (correct) setCorrectCount((current) => current + 1);
            else setWrongCount((current) => current + 1);
            if (correct) onRemoveBookmark(word.id);
          }}
          onNext={() => setIndex((current) => current + 1)}
          isBookmarked={bookmarks.some(({ id }) => id === word.id)}
          onToggleBookmark={() => onToggleBookmark(word.id)}
          isBookmarkReview
        />
      ) : reviewOrder.length > 0 && index >= reviewOrder.length ? (
        <section className={appStyles.complete}>
          <h2>단어장 학습을 마쳤어요.</h2>
          <strong className={appStyles['complete-score']}>
            {correctCount}/{reviewOrder.length}
          </strong>
          <p>
            맞힌 단어 {correctCount}개 · 틀린 단어 {wrongCount}개
            <br />
            맞힌 단어는 단어장에서 제거했어요.
          </p>
          <div className={appStyles['complete-actions']}>
            <button
              className="button-secondary"
              type="button"
              onClick={() => {
                setReviewOrder(shuffle(reviewOrder));
                setIndex(0);
                setCorrectCount(0);
                setWrongCount(0);
              }}
            >
              다시 학습하기
            </button>
            <button
              className={`${appStyles.primary} button-primary`}
              type="button"
              onClick={() => navigate('/')}
            >
              대시보드로 가기
            </button>
          </div>
        </section>
      ) : (
        <p className={styles.empty}>단어장에 학습할 단어가 없어요.</p>
      )}
    </section>
  );
}
