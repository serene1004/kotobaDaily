import { useLayoutEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import styles from './Dialog.module.css';

type Props = {
  titleId: string;
  descriptionId?: string;
  compact?: boolean;
  onDismiss: () => void;
  header: ReactNode;
  children: ReactNode;
  actions: ReactNode;
};

export function Dialog({
  titleId,
  descriptionId,
  compact = false,
  onDismiss,
  header,
  children,
  actions,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return undefined;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      data-compact={compact}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
    >
      <header>{header}</header>
      {children}
      <footer className={styles.actions}>{actions}</footer>
    </dialog>
  );
}
