import { useEffect, useState, useSyncExternalStore } from 'react';
import {
  Link,
  matchPath,
  Route,
  Routes,
  useBlocker,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { AppHeader } from './components/AppHeader';
import styles from './App.module.css';
import { Dashboard } from './components/Dashboard';
import { StudySession } from './components/StudySession';
import { StudyExitDialog } from './components/StudyExitDialog';
import { Updates } from './components/Updates';
import type { KanaScript } from './data/kana';
import { KanaPage } from './components/KanaPage';
import { ProgressPage } from './components/ProgressPage';
import { WordFinder } from './components/WordFinder';
import { BookmarkStudy } from './components/BookmarkStudy';
import { VocabularyQuiz } from './components/VocabularyQuiz';
import { useStudyProgress } from './hooks/useStudyProgress';
import { useVocabulary } from './hooks/useVocabulary';
import { getStorageFailure, readStorage, subscribeStorageFailure, writeStorage } from './lib/study';
import type { SessionDifficulty } from './types';

type Theme = 'light' | 'dark';

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [level, setLevel] = useState<'N5' | 'N4' | 'N3'>(() => {
    const saved = readStorage<string>('studyLevel', 'N5');
    return saved === 'N4' || saved === 'N3' ? saved : 'N5';
  });
  const [kanaScript, setKanaScript] = useState<KanaScript>(() => {
    const saved = readStorage<string>('kanaScript', 'hiragana');
    return saved === 'katakana' ? 'katakana' : 'hiragana';
  });
  const [studyStarted, setStudyStarted] = useState(false);
  const [showLevelComplete, setShowLevelComplete] = useState(false);
  const storageFailed = useSyncExternalStore(subscribeStorageFailure, getStorageFailure);
  const [bookmarkSize, setBookmarkSize] = useState<5 | 10>(() =>
    readStorage<number>('bookmarkSetSize', 10) === 5 ? 5 : 10,
  );
  const [sessionSize, setSessionSize] = useState<5 | 10>(() => {
    const saved = readStorage<number>('studySetSize', 10);
    return saved === 5 ? 5 : 10;
  });
  const { words, loading, failedLevels } = useVocabulary();
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = readStorage<string>('theme', '');

    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  const hideBottomNav = ['/study', '/bookmark-study', '/quiz', '/kana'].some((path) =>
    matchPath(path, location.pathname),
  );
  const {
    advance,
    bookmarks,
    correctCount,
    currentQuestSize,
    index,
    levelSummaries,
    quest,
    sessionDifficulty,
    word,
    recordAnswer,
    rateSessionDifficulty,
    removeBookmark,
    restartUnstartedQuest,
    startAnotherQuest,
    toggleBookmark,
    toggleBookmarkById,
  } = useStudyProgress(words, level, sessionSize);
  const isActiveStudy =
    Boolean(matchPath('/study', location.pathname)) &&
    studyStarted &&
    !showLevelComplete &&
    quest.length > 0 &&
    index < quest.length;
  const blocker = useBlocker(isActiveStudy);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    writeStorage('theme', theme);
  }, [theme]);

  useEffect(() => writeStorage('kanaScript', kanaScript), [kanaScript]);
  useEffect(() => writeStorage('studyLevel', level), [level]);
  useEffect(() => writeStorage('bookmarkSetSize', bookmarkSize), [bookmarkSize]);
  useEffect(() => writeStorage('studySetSize', sessionSize), [sessionSize]);

  const selectedSummary = levelSummaries.find((summary) => summary.level === level);
  const levelComplete = Boolean(
    selectedSummary?.total && selectedSummary.learned === selectedSummary.total,
  );
  const nextLevel = level === 'N5' ? 'N4' : level === 'N4' ? 'N3' : null;
  const startStudy = () => {
    if (levelComplete) {
      setShowLevelComplete(true);
      navigate('/study');
      return;
    }
    setShowLevelComplete(false);
    if (quest.length > 0 && index >= quest.length) {
      startAnotherQuest();
    } else if (
      quest.length > 0 &&
      index === 0 &&
      (currentQuestSize !== sessionSize || quest.length < sessionSize)
    ) {
      restartUnstartedQuest();
    }
    setStudyStarted(true);
    navigate('/study');
  };

  const selectStudyLevel = (selectedLevel: 'N5' | 'N4' | 'N3') => {
    setLevel(selectedLevel);
    setShowLevelComplete(false);
    setStudyStarted(false);
  };

  const study = (
    <>
      <section className="page-heading">
        <p className="eyebrow">{level} VOCABULARY</p>
        <h1>{level} 단어 학습</h1>
      </section>
      {loading ? (
        <section className={styles.complete}>
          <p>오늘의 단어를 불러오는 중이에요.</p>
        </section>
      ) : !words.some((word) => word.jlptLevel === level) ? (
        <section className={styles.complete}>
          <h2>
            {failedLevels.includes(level) ? '단어를 불러오지 못했어요.' : '학습할 단어가 없어요.'}
          </h2>
          <p>
            {failedLevels.includes(level)
              ? '잠시 후 페이지를 새로고침해 주세요.'
              : `${level} 단어 데이터를 준비한 뒤 다시 시도해 주세요.`}
          </p>
        </section>
      ) : showLevelComplete ? (
        <section className={styles.complete}>
          <h2>{level} 단어를 모두 한 번 이상 맞혔어요!</h2>
          <p>같은 레벨을 계속 복습하거나 다음 학습을 선택해 주세요.</p>
          <p>
            계속 복습하면 복습 예정 단어를 먼저 출제하고 나머지는 무작위로 골라요. 정답·오답과 복습
            일정도 갱신돼요.
          </p>
          <div className={styles['complete-actions']}>
            <button
              className={`${styles.primary} button-primary`}
              type="button"
              onClick={() => {
                startAnotherQuest(true);
                setShowLevelComplete(false);
                setStudyStarted(true);
              }}
            >
              {level} 계속 복습하기
            </button>
            {nextLevel && (
              <button
                className="button-secondary"
                type="button"
                onClick={() => selectStudyLevel(nextLevel)}
              >
                {nextLevel} 학습하기
              </button>
            )}
          </div>
        </section>
      ) : !studyStarted ? (
        <section className={styles.complete}>
          <p className="eyebrow">오늘 공부할 레벨</p>
          <h2>어떤 단어를 공부할까요?</h2>
          <p>선택한 JLPT 레벨의 단어로 오늘의 학습을 시작해요.</p>
          <div className={styles['level-options']} role="group" aria-label="JLPT 레벨 선택">
            {(['N5', 'N4', 'N3'] as const).map((option) => (
              <button
                key={option}
                className="button-option"
                type="button"
                aria-pressed={level === option}
                onClick={() => setLevel(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <button className={`${styles.primary} button-primary`} type="button" onClick={startStudy}>
            {level} 단어 공부 시작하기
          </button>
        </section>
      ) : quest.length === 0 ? (
        <section className={styles.complete}>
          <h2>오늘 더 학습할 단어가 없어요.</h2>
          <p>
            {level}에서 오늘 학습할 수 있는 단어를 모두 확인했어요.
            <br />
            다른 레벨을 선택하거나 내일 다시 학습해 주세요.
          </p>
          <div className={styles['complete-actions']}>
            <button className="button-secondary" type="button" onClick={() => navigate('/')}>
              대시보드로 가기
            </button>
          </div>
        </section>
      ) : index >= quest.length && quest.length ? (
        <section className={styles.complete}>
          <h2>오늘의 학습을 마쳤어요.</h2>
          <strong className={styles['complete-score']}>
            {correctCount}/{quest.length}
          </strong>
          <p>
            이번 세트에서 맞힌 단어예요.
            <br />
            새로운 단어로 한 세트 더 학습할 수 있어요.
          </p>
          <div className={styles['difficulty-rating']}>
            <p>이번 학습은 어땠나요?</p>
            {sessionDifficulty ? (
              <span role="status">
                {sessionDifficulty === 'hard'
                  ? '이번 세트의 정답 단어를 내일 다시 복습할게요.'
                  : sessionDifficulty === 'easy'
                    ? '이번 세트의 정답 단어는 복습 간격을 늘렸어요.'
                    : '현재 복습 간격을 유지할게요.'}
              </span>
            ) : (
              <div role="group" aria-label="이번 학습 난이도 평가">
                {(
                  [
                    ['hard', '어려웠어요'],
                    ['okay', '적당했어요'],
                    ['easy', '쉬웠어요'],
                  ] as [SessionDifficulty, string][]
                ).map(([difficulty, label]) => (
                  <button
                    key={difficulty}
                    className="button-secondary"
                    type="button"
                    onClick={() => rateSessionDifficulty(difficulty)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className={styles['complete-actions']}>
            <button className="button-secondary" type="button" onClick={() => navigate('/')}>
              대시보드로 가기
            </button>
            <button
              className={`${styles.primary} button-primary`}
              type="button"
              onClick={startStudy}
            >
              다른 단어 더 공부하기
            </button>
          </div>
        </section>
      ) : (
        <StudySession
          word={word}
          progress={index}
          total={quest.length || 10}
          onAnswer={recordAnswer}
          onNext={advance}
          isBookmarked={Boolean(word && bookmarks.some((item) => item.id === word.id))}
          onToggleBookmark={toggleBookmark}
        />
      )}
    </>
  );

  return (
    <div className={styles.shell} data-bottom-nav={!hideBottomNav}>
      <AppHeader
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        hideBottomNav={hideBottomNav}
      />
      <main>
        {storageFailed && (
          <p className={styles.storageWarning} role="alert">
            학습 기록을 브라우저에 저장하지 못했어요. 현재 화면에서 계속 공부할 수 있지만
            새로고침하거나 닫으면 최근 기록이 사라질 수 있어요. 브라우저의 저장 공간과 사이트 데이터
            설정을 확인해 주세요.
          </p>
        )}
        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                kanaScript={kanaScript}
                onSelectScript={setKanaScript}
                bookmarkCount={bookmarks.length}
                bookmarkSize={bookmarkSize}
                onSelectBookmarkSize={setBookmarkSize}
                selectedLevel={level}
                sessionSize={sessionSize}
                resumeProgress={
                  word && index > 0 && index < quest.length && !levelComplete
                    ? { completed: index, total: quest.length }
                    : undefined
                }
                loading={loading}
                hasLoadError={failedLevels.length > 0}
                levelSummaries={levelSummaries}
                onStudy={startStudy}
                onSelectLevel={selectStudyLevel}
                onSelectSessionSize={setSessionSize}
              />
            }
          />
          <Route path="/study" element={study} />
          <Route
            path="/quiz"
            element={
              loading ? (
                <section className={styles.complete}>
                  <p>퀴즈 단어를 준비하고 있어요.</p>
                </section>
              ) : (
                <VocabularyQuiz
                  bookmarks={bookmarks}
                  onToggleBookmark={toggleBookmarkById}
                  words={words}
                  level={level}
                  size={sessionSize}
                  onSelectLevel={selectStudyLevel}
                  startImmediately={Boolean(
                    (location.state as { startImmediately?: boolean } | null)?.startImmediately,
                  )}
                />
              )
            }
          />
          {(['/words', '/bookmarks'] as const).map((path) => (
            <Route
              key={path}
              path={path}
              element={
                <WordFinder
                  key={path}
                  bookmarksOnly={path === '/bookmarks'}
                  words={words}
                  bookmarks={bookmarks}
                  loading={loading}
                  failedLevels={failedLevels}
                  onToggleBookmark={toggleBookmarkById}
                />
              }
            />
          ))}
          <Route
            path="/bookmark-study"
            element={
              loading ? (
                <p role="status">단어장을 불러오는 중이에요.</p>
              ) : (
                <BookmarkStudy
                  size={bookmarkSize}
                  bookmarks={bookmarks}
                  onToggleBookmark={toggleBookmarkById}
                  onRemoveBookmark={removeBookmark}
                />
              )
            }
          />
          <Route
            path="/kana"
            element={<KanaPage kanaScript={kanaScript} onSelectScript={setKanaScript} />}
          />
          <Route
            path="/progress"
            element={<ProgressPage selectedLevel={level} levelSummaries={levelSummaries} />}
          />
          <Route path="/updates" element={<Updates />} />
        </Routes>
      </main>
      {!hideBottomNav && (
        <footer className={styles.footer}>
          <Link to="/updates">업데이트</Link>
        </footer>
      )}
      {blocker.state === 'blocked' && (
        <StudyExitDialog onContinue={() => blocker.reset?.()} onExit={() => blocker.proceed?.()} />
      )}
    </div>
  );
}

export default App;
