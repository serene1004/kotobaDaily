import type { useDashboardActivity } from '../../hooks/useDashboardActivity';
import { Icon } from '../Icon';
import styles from '../Dashboard.module.css';

type Props = {
  activity: ReturnType<typeof useDashboardActivity>;
};

export function ActivityStats({ activity }: Props) {
  return (
    <div className={styles.stats}>
      <article>
        <Icon name="calendar" />
        <span>오늘 학습</span>
        <b>{activity.todayStudied}회</b>
      </article>
      <article>
        <Icon name="flame" />
        <span>연속 학습일</span>
        <b>{activity.streak}일</b>
      </article>
      <article>
        <Icon name="books" />
        <span>누적 학습</span>
        <b>{activity.studiedCount}회</b>
      </article>
    </div>
  );
}
