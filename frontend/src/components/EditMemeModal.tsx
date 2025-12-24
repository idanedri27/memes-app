import { useState } from 'react';
import styles from './EditMemeModal.module.css';

interface Props {
  initialName: string;
  onSave: (name: string) => void;
  onClose: () => void;
}

export default function EditMemeModal({
  initialName,
  onSave,
  onClose,
}: Props) {
  const [name, setName] = useState(initialName);
  const [isSaving, setIsSaving] = useState(false);

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
    <h2 className={styles.title}>עריכת שם תמונה</h2>

    <label dir="rtl" className={styles.label}> שנה שם כאן </label>

    <input
    className={styles.input}
    value={name}
    onChange={(e) => setName(e.target.value)}
    autoFocus
    />

    <div className={styles.actions}>
    <button className={styles.cancel} onClick={onClose}>
        ביטול
    </button>
    <button
    className={styles.save}
    disabled={isSaving || !name.trim()}
    onClick={async () => {
        setIsSaving(true);
        await onSave(name);
        setIsSaving(false);
    }}
    >
    {isSaving ? 'שומר…' : 'שמירה'}
    </button>
    </div>
      </div>
    </div>
  );
}
