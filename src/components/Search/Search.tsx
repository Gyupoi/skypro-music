'use client';

import styles from './Search.module.css';

type SearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function Search({ value, onChange }: SearchProps) {
  return (
    <div className={styles.centerblockSearch}>
      <svg className={styles.searchSvg}>
        <use xlinkHref="/img/icon/sprite.svg#icon-search"></use>
      </svg>

      <input
        className={styles.searchText}
        type="search"
        placeholder="Поиск"
        name="search"
        aria-label="Поиск треков"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
