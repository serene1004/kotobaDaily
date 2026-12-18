import { releases, type ReleaseCategory } from '../data/releases';
import { Icon } from './Icon';
import styles from './Updates.module.css';

const categories = [
  { key: 'added', title: '새로운 기능', icon: 'sparkles' },
  { key: 'ui', title: '화면 및 사용성 개선', icon: 'palette' },
  { key: 'improved', title: '학습 기능 개선', icon: 'book' },
  { key: 'fixed', title: '오류 수정', icon: 'wrench' },
  { key: 'data', title: '단어 데이터 업데이트', icon: 'books' },
] as const satisfies readonly { key: ReleaseCategory; title: string; icon: string }[];

export function Updates() {
  return (
    <section className={styles.page}>
      <div className="page-heading">
        <p className="eyebrow">KOTOBA DAILY</p>
        <h1>Release notes</h1>
      </div>
      {releases.map((release) => (
        <article key={`${release.date}-${release.version ?? 'initial'}`} className={styles.release}>
          <div className={styles.meta}>
            <span>{release.version ? `v${release.version}` : '초기 배포'}</span>
            <time dateTime={release.date.replaceAll('.', '-')}>{release.date}</time>
          </div>
          <h2>{release.title}</h2>
          {categories.map(({ key, title, icon }) => {
            const items = release.changes[key];
            if (!items?.length) return null;
            return (
              <section key={key} className={styles.group} data-category={key}>
                <h3>
                  <Icon name={icon} size={21} />
                  {title}
                </h3>
                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            );
          })}
        </article>
      ))}
    </section>
  );
}
