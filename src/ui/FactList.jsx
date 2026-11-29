import s from "./FactList.module.css";

/** Label / value pairs (Role, Tools, Brief ...). Empty values are skipped. */
export default function FactList({ items = [], columns = 1 }) {
  const shown = items.filter((item) => item.value);
  if (!shown.length) return null;
  return (
    <dl className={s.list} style={{ "--cols": columns }}>
      {shown.map((item) => (
        <div key={item.label} id={item.id} className={s.item}>
          <dt className={s.label}>{item.label}</dt>
          <dd className={s.value}>
            {String(item.value).split("\n").map((para, i) => <p key={i}>{para}</p>)}
          </dd>
        </div>
      ))}
    </dl>
  );
}
