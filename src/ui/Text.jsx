import s from "./Text.module.css";

export default function Text({ children, muted = true, size = "md" }) {
  return <p className={`${s.text} ${muted ? s.muted : ""} ${s[size]}`}>{children}</p>;
}
