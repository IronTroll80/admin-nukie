import { useState } from 'react';
import styles from './checkbox.module.css';

interface CustomCheckboxProps {
  label: string;
  sub?: string;
}

export default function Checkbox({ label, sub }: CustomCheckboxProps) {
  const [checked, setChecked] = useState(false);

  const handleToggle = () => setChecked(!checked);

  return (
    <label className={styles.checkboxContainer}>
      <input
        type="checkbox"
        checked={checked}
        onChange={handleToggle}
      />
      <span className={styles.checkmark}></span>
      <div className={styles.content}>
        <p className={styles.title}>{label}</p>
        <p className={styles.subtitle}>{sub}</p>
      </div>
  </label>
  );
}