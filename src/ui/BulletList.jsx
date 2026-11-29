import s from "./BulletList.module.css";

/** List with the accent-dot markers used in the project spreads. */
export default function BulletList({ items = [] }) {
  if (!items.length) return null;
  return (
    <ul className={s.list}>
      {items.map((item, i) => (
        <li key={i} className={s.item}>{item}</li>
      ))}
    </ul>
  );
}
