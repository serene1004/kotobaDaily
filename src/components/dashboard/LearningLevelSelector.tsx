import { SessionSizeSelector } from './SessionSizeSelector';
import { StudyActionBar } from './StudyActionBar';
import { Icon } from '../Icon';
import styles from '../Dashboard.module.css';

type Props = {
  selectedLevel: 'N5' | 'N4' | 'N3';
  sessionSize: 5 | 10;
  resumeProgress?: { completed: number; total: number };
  levelSummaries: {
    level: 'N5' | 'N4' | 'N3';
    total: number;
    learned: number;
    dueReviews: number;
  }[];
  onStudy: () => void;
  onSelectLevel: (level: 'N5' | 'N4' | 'N3') => void;
  onSelectSessionSize: (size: 5 | 10) => void;
};

export function LearningLevelSelector({
  selectedLevel,
  sessionSize,
  resumeProgress,
  levelSummaries,
  onStudy,
  onSelectLevel,
  onSelectSessionSize,
}: Props) {
  const selectedLevelAvailable = levelSummaries.some(
    (summary) => summary.level === selectedLevel && summary.total > 0,
  );

  return (
    <div className={styles.learningContent}>
      <div className={styles['learning-heading']}>
        <p className="eyebrow">{selectedLevel} VOCABULARY</p>
        <h2>단어의 뜻과 읽는 법을 익혀요</h2>
        <p>
          {resumeProgress
            ? `이번 세트 ${resumeProgress.total}개 중 ${resumeProgress.completed}개를 마쳤어요. 이어서 학습해 보세요.`
            : '레벨과 한 세트에 공부할 단어 수를 선택해 보세요.'}
        </p>
      </div>
      <div className={styles.levelCards} role="group" aria-label="학습 레벨 선택">
        {levelSummaries.map(({ level, total, learned, dueReviews }) => {
          const percent = total
            ? learned === total
              ? 100
              : Math.min(99, Math.round((learned / total) * 100))
            : 0;
          return (
            <article key={level} className={styles.levelCard}>
              <div className={styles.cardName}>
                <strong>{level}</strong>
                <span>
                  {total
                    ? `${learned.toLocaleString()} / ${total.toLocaleString()} 단어`
                    : '데이터 없음'}
                </span>
              </div>
              <div className={styles.progress}>
                <div
                  className={styles['level-track']}
                  role="progressbar"
                  aria-label={`${level} 학습 진도`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={percent}
                >
                  <i style={{ width: `${percent}%` }} />
                </div>
                <b>{percent}%</b>
              </div>
              <span className={dueReviews ? styles['review-due'] : styles['review-clear']}>
                {dueReviews ? `복습 ${dueReviews}개` : '복습 없음'}
              </span>
              <button
                aria-label={`${level} ${total ? '선택' : '데이터 없음'}`}
                type="button"
                disabled={total === 0}
                aria-pressed={selectedLevel === level}
                onClick={() => onSelectLevel(level)}
              >
                {selectedLevel === level && <Icon name="check" size={18} />}
              </button>
            </article>
          );
        })}
      </div>
      <StudyActionBar
        optionLabel={resumeProgress ? '다음 세트 학습량' : '한 세트 학습량'}
        label={
          selectedLevelAvailable
            ? `${selectedLevel} ${resumeProgress ? '학습 이어하기' : '단어 공부 시작하기'}`
            : `${selectedLevel} 데이터 없음`
        }
        disabled={!selectedLevelAvailable}
        onStudy={onStudy}
      >
        <SessionSizeSelector size={sessionSize} onSelect={onSelectSessionSize} />
      </StudyActionBar>
    </div>
  );
}
