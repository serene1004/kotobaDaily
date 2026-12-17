import { Link, NavLink } from 'react-router-dom';
import { Icon } from './Icon';
import styles from './AppHeader.module.css';

const destinations = [
  { to: '/', icon: 'home', label: '홈' },
  { to: '/words', icon: 'book', label: '사전' },
  { to: '/bookmarks', icon: 'bookmark', label: '단어장' },
  { to: '/progress', icon: 'chart', label: '통계' },
] as const;

type Props = {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  hideBottomNav: boolean;
};

export function AppHeader({ theme, onToggleTheme, hideBottomNav }: Props) {
  return (
    <header className={styles.header}>
      <Link to="/">
        <img
          className={styles.logo}
          src={`${import.meta.env.BASE_URL}logo-header-${theme}.png`}
          alt="ことば Kotoba Daily"
        />
      </Link>
      <nav className={styles.navigation} aria-label="주 메뉴" data-hidden-mobile={hideBottomNav}>
        {destinations.map(({ to, icon, label }) => (
          <NavLink key={to} to={to} end>
            <Icon name={icon} size={21} />
            {label}
          </NavLink>
        ))}
      </nav>
      <button
        className={styles.theme}
        type="button"
        aria-label={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
        onClick={onToggleTheme}
      >
        <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={20} />
      </button>
    </header>
  );
}
