import styles from './MemeCard.module.css';

interface MemeCardProps {
  name: string;
  imageUrl: string;
  onEdit: () => void;
}

export default function MemeCard({
  name,
  imageUrl,
  onEdit,
}: MemeCardProps) {
  return (
    <div className={styles.card}>
      <img src={imageUrl} alt={name} className={styles.image} />
      <div className={styles.footer}>
        <p className={styles.name}>{name}</p>
        <button className={styles.editBtn} onClick={onEdit}>
          עריכה
        </button>
      </div>
    </div>
  );
}
