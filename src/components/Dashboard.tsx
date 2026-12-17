import { useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent } from 'react';
import { KanaScriptSelector } from './KanaScriptSelector';
import type { KanaSelection } from './KanaScriptSelector';
import { StudyActionBar } from './dashboard/StudyActionBar';
import { HomeActivity } from './dashboard/HomeActivity';
import { BookmarkStudyTab } from './dashboard/BookmarkStudyTab';
import { LearningLevelSelector } from './dashboard/LearningLevelSelector';
import styles from './Dashboard.module.css';

const tabs = [
  ['vocabulary', '단어 공부', '단어'],
  ['quiz', '단어 퀴즈', '퀴즈'],
  ['kana', '가나 공부', '가나'],
  ['bookmarks', '단어장', '단어장'],
] as const;

type Props = KanaSelection &
  ComponentProps<typeof LearningLevelSelector> &
  ComponentProps<typeof BookmarkStudyTab>;

export function Dashboard({
  kanaScript,
  onSelectScript,
  bookmarkCount,
  bookmarkSize,
  onSelectBookmarkSize,
  loading,
  hasLoadError,
  selectedLevel,
  sessionSize,
  resumeProgress,
  levelSummaries,
  onStudy,
  onSelectLevel,
  onSelectSessionSize,
}: Props) {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number][0]>('vocabulary');
  const quizAvailable =
    !loading && levelSummaries.some(({ level, total }) => level === selectedLevel && total > 0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const currentIndex = tabs.findIndex(([id]) => id === activeTab);
    const nextIndex =
      event.key === 'ArrowRight'
        ? (currentIndex + 1) % tabs.length
        : event.key === 'ArrowLeft'
          ? (currentIndex - 1 + tabs.length) % tabs.length
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? tabs.length - 1
              : -1;
    if (nextIndex < 0) return;
    event.preventDefault();
    setActiveTab(tabs[nextIndex][0]);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section>
      <div className={`page-heading ${styles.hero}`}>
        <div>
          <p className="eyebrow">JAPANESE STUDY</p>
          <h1>일본어 학습</h1>
          <p>매일 조금씩, 꾸준히 익혀요.</p>
        </div>
        <img src={`${import.meta.env.BASE_URL}study-cat.webp`} alt="" width="1080" height="360" />
      </div>
      <HomeActivity />
      <div className={styles.studyModes}>
        <div className={styles.tabs} role="tablist" aria-label="학습 모드 선택">
          {tabs.map(([id, label, shortLabel], index) => (
            <button
              key={id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={`study-mode-tab-${id}`}
              type="button"
              role="tab"
              aria-label={label}
              aria-selected={activeTab === id}
              aria-controls="study-mode-panel"
              tabIndex={activeTab === id ? 0 : -1}
              onClick={() => setActiveTab(id)}
              onKeyDown={handleTabKeyDown}
            >
              <span className={styles.fullLabel}>{label}</span>
              <span className={styles.shortLabel}>{shortLabel}</span>
            </button>
          ))}
        </div>
        <section
          className={styles.learning}
          id="study-mode-panel"
          role="tabpanel"
          aria-labelledby={`study-mode-tab-${activeTab}`}
          tabIndex={0}
        >
          {activeTab === 'vocabulary' ? (
            <LearningLevelSelector
              selectedLevel={selectedLevel}
              sessionSize={sessionSize}
              resumeProgress={resumeProgress}
              levelSummaries={levelSummaries}
              onStudy={onStudy}
              onSelectLevel={onSelectLevel}
              onSelectSessionSize={onSelectSessionSize}
            />
          ) : activeTab === 'quiz' ? (
            <div className={styles.learningContent}>
              <div className={styles['learning-heading']}>
                <p className="eyebrow">{selectedLevel} VOCABULARY QUIZ</p>
                <h2>뜻을 보고 단어를 골라요</h2>
                <p role="status">
                  {loading
                    ? '퀴즈 단어를 불러오는 중이에요.'
                    : quizAvailable
                      ? '한국어 뜻에 맞는 일본어 단어를 선택하고 바로 정답을 확인해요.'
                      : `${selectedLevel} 퀴즈 단어를 불러오지 못했어요.`}
                </p>
              </div>
              <StudyActionBar
                optionLabel="퀴즈 레벨"
                label={`${selectedLevel} 퀴즈 시작하기`}
                to="/quiz"
                disabled={!quizAvailable}
                state={{ startImmediately: true }}
              >
                <div className={styles.studyOptions} role="group" aria-label="퀴즈 레벨 선택">
                  {levelSummaries.map(({ level, total }) => (
                    <button
                      key={level}
                      type="button"
                      aria-label={!loading && total === 0 ? `${level} 데이터 없음` : level}
                      disabled={total === 0}
                      aria-pressed={selectedLevel === level}
                      onClick={() => onSelectLevel(level)}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </StudyActionBar>
            </div>
          ) : activeTab === 'kana' ? (
            <div className={styles.learningContent}>
              <div className={styles['learning-heading']}>
                <p className="eyebrow">HIRAGANA & KATAKANA</p>
                <h2>가나를 쓰며 익혀요</h2>
                <p>문자를 선택하고 획순에 맞춰 쓰는 연습을 해요.</p>
              </div>
              <StudyActionBar optionLabel="문자 종류" label="가나 공부 시작하기" to="/kana">
                <KanaScriptSelector
                  className={styles.studyOptions}
                  kanaScript={kanaScript}
                  onSelectScript={onSelectScript}
                />
              </StudyActionBar>
            </div>
          ) : (
            <BookmarkStudyTab
              bookmarkCount={bookmarkCount}
              bookmarkSize={bookmarkSize}
              onSelectBookmarkSize={onSelectBookmarkSize}
              loading={loading}
              hasLoadError={hasLoadError}
            />
          )}
        </section>
      </div>
    </section>
  );
}
