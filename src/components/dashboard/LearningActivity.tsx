import { ActivityStats } from './ActivityStats';
import { Icon } from '../Icon';
import styles from '../Dashboard.module.css';
import { ActivityCalendar } from './ActivityCalendar';
import { WeeklyActivityChart } from './WeeklyActivityChart';
import type { useDashboardActivity } from '../../hooks/useDashboardActivity';

type ActivityLevel = 'N5' | 'N4' | 'N3' | 'all';

type Props = {
  selectedLevel: ActivityLevel;
  activity: ReturnType<typeof useDashboardActivity>;
  onSelectLevel: (level: ActivityLevel) => void;
};

export function LearningActivity({ selectedLevel, activity, onSelectLevel }: Props) {
  const { completedDates, progressByDate, today, weeklyCount, weeklyProgress } = activity;

  return (
    <>
      <div className={styles.activitySummary}>
        <label className={styles['activity-toolbar']} htmlFor="activity-level">
          <span>집계 기준</span>
          <span className={styles['activity-select-wrap']}>
            <select
              id="activity-level"
              value={selectedLevel}
              onChange={(event) => onSelectLevel(event.target.value as ActivityLevel)}
            >
              <option value="all">전체 레벨</option>
              <option value="N5">N5</option>
              <option value="N4">N4</option>
              <option value="N3">N3</option>
            </select>
            <Icon name="chevronDown" size={16} />
          </span>
        </label>
        <ActivityStats activity={activity} />
      </div>
      <div className={styles.charts}>
        <ActivityCalendar
          today={today}
          progressByDate={progressByDate}
          completedDates={completedDates}
        />
        <WeeklyActivityChart days={weeklyProgress} weeklyCount={weeklyCount} />
      </div>
    </>
  );
}
