import { Dialog } from './Dialog';
import { Icon } from './Icon';
import styles from './StudyExitDialog.module.css';

type Props = {
  onContinue: () => void;
  onExit: () => void;
};

export function StudyExitDialog({ onContinue, onExit }: Props) {
  return (
    <Dialog
      compact
      titleId="exit-dialog-title"
      descriptionId="exit-dialog-description"
      onDismiss={onContinue}
      header={
        <>
          <span className={styles.badge}>
            <Icon name="book" size={32} />
          </span>
          <h2 className={styles.title} id="exit-dialog-title">
            학습을 잠시 멈출까요?
          </h2>
        </>
      }
      actions={
        <>
          <button className="button-primary" type="button" onClick={onContinue}>
            계속 공부하기
          </button>
          <button className="button-secondary" type="button" onClick={onExit}>
            나가기
          </button>
        </>
      }
    >
      <p className={styles.description} id="exit-dialog-description">
        지금 나가도 다음에 이 단어부터 이어서 공부할 수 있어요.
      </p>
    </Dialog>
  );
}
