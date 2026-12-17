import { Link } from 'react-router-dom';
import { Icon } from '../Icon';
import { SessionSizeSelector } from './SessionSizeSelector';
import { StudyActionBar } from './StudyActionBar';
import styles from '../Dashboard.module.css';

type Props = {
  bookmarkCount: number;
  bookmarkSize: 5 | 10;
  onSelectBookmarkSize: (size: 5 | 10) => void;
  loading: boolean;
  hasLoadError: boolean;
};

export function BookmarkStudyTab({
  bookmarkCount,
  bookmarkSize,
  onSelectBookmarkSize,
  loading,
  hasLoadError,
}: Props) {
  const canStudy = !loading && bookmarkCount > 0;

  return (
    <div className={styles.learningContent}>
      <div className={styles['learning-heading']}>
        <div className={styles.bookmarkTitle}>
          <div>
            <p className="eyebrow">SAVED WORDS</p>
            <h2>내 단어장</h2>
          </div>
          <Link className="button-secondary" to="/bookmarks">
            전체 보기 <Icon name="arrowUpRight" size={16} />
          </Link>
        </div>
        <p role="status">
          {loading
            ? '단어장을 불러오는 중이에요.'
            : hasLoadError
              ? `일부 단어를 불러오지 못했어요. 불러온 단어는 ${bookmarkCount}개예요.`
              : bookmarkCount
                ? `${bookmarkCount}개`
                : '아직 저장한 단어가 없어요. 사전에서 단어를 저장해 보세요.'}
          {canStudy &&
            !hasLoadError &&
            (bookmarkCount <= bookmarkSize
              ? '를 모두 학습해요.'
              : ` 중 ${bookmarkSize}개를 무작위로 골라요.`)}
          {canStudy &&
            hasLoadError &&
            bookmarkCount > bookmarkSize &&
            ` 무작위로 ${bookmarkSize}개를 골라요.`}
          {canStudy && ' 맞힌 단어는 단어장에서 제거돼요.'}
        </p>
      </div>
      {canStudy && (
        <StudyActionBar optionLabel="한 세트 학습량" label="학습 시작하기" to="/bookmark-study">
          <SessionSizeSelector size={bookmarkSize} onSelect={onSelectBookmarkSize} />
        </StudyActionBar>
      )}
    </div>
  );
}
