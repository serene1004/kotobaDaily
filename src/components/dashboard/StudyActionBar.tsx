import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../Icon';
import styles from '../Dashboard.module.css';

type Props = {
  label: string;
  optionLabel: string;
  children: ReactNode;
} & (
  | {
      to: '/quiz' | '/kana' | '/bookmark-study';
      state?: { startImmediately: boolean };
      disabled?: boolean;
    }
  | { onStudy: () => void; disabled: boolean }
);

export function StudyActionBar({ label, optionLabel, children, ...action }: Props) {
  const content = (
    <>
      {label}
      <Icon name="arrowRight" size={20} />
    </>
  );

  return (
    <div className={styles.studyFooter}>
      <div className={styles.studySetting}>
        <span>
          <Icon name="book" size={20} />
          {optionLabel}
        </span>
        {children}
      </div>
      {'to' in action && !action.disabled ? (
        <Link className="button-primary" to={action.to} state={action.state}>
          {content}
        </Link>
      ) : (
        <button
          className="button-primary"
          type="button"
          disabled={action.disabled}
          onClick={'onStudy' in action ? action.onStudy : undefined}
        >
          {content}
        </button>
      )}
    </div>
  );
}
