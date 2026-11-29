import s from "./Eyebrow.module.css";

export default function Eyebrow({ children, accent = false }) {
  return <p className={`${s.eyebrow} ${accent ? s.accent : ""}`}>{children}</p>;
}
