import s from "./Numeral.module.css";

/** Big index number: 01, 02 ... */
export default function Numeral({ value, size = "md" }) {
  return <span className={`${s.numeral} ${s[size]}`}>{String(value).padStart(2, "0")}</span>;
}
