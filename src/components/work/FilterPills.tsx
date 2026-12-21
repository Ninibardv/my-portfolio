import styles from './FilterPills.module.css';

export interface FilterOption<K extends string> {
  key: K;
  label: string;
  count: number;
}

/** Pill toggles; the active one shows its count ("All · 6"). */
export default function FilterPills<K extends string>({
  options,
  value,
  onChange,
}: {
  options: FilterOption<K>[];
  value: K;
  onChange: (key: K) => void;
}) {
  return (
    <div className={styles.row} role="group" aria-label="Filter projects">
      {options.map((o) => {
        const active = o.key === value;
        return (
          <button
            key={o.key}
            type="button"
            className={`${styles.pill} ${active ? styles.active : ''}`}
            aria-pressed={active}
            onClick={() => onChange(o.key)}
          >
            {active ? `${o.label} · ${o.count}` : o.label}
          </button>
        );
      })}
    </div>
  );
}
