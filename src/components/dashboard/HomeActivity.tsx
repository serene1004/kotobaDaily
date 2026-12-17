import { Link } from 'react-router-dom';
import { ActivityStats } from './ActivityStats';
import { Icon } from '../Icon';
import { useDashboardActivity } from '../../hooks/useDashboardActivity';
import styles from '../Dashboard.module.css';

export function HomeActivity() {
  const activity = useDashboardActivity();
  return (
    <section className={styles['home-activity']} aria-labelledby="home-activity-title">
      <div className={styles['home-activity-heading']}>
        <h2 id="home-activity-title">
          <Icon name="chart" />
          학습 현황
        </h2>
        <Link className={`${styles['home-activity-link']} button-secondary`} to="/progress">
          전체 통계 보기 <Icon name="arrowUpRight" size={16} />
        </Link>
      </div>
      <ActivityStats activity={activity} />
    </section>
  );
}
