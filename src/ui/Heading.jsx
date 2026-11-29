import s from "./Heading.module.css";

/**
 * Title with an optional accent line, e.g. "Selected" / "Projects".
 * variant: "sans" (editorial red titles) | "serif" (classic caps)
 */
export default function Heading({ children, accent, as: Tag = "h2", variant = "sans", size = "md" }) {
  return (
    <Tag className={`${s.heading} ${s[variant]} ${s[size]}`}>
      {children && <span className={s.line}>{children}</span>}
      {children && accent && " "}
      {accent && <span className={`${s.line} ${s.accent}`}>{accent}</span>}
    </Tag>
  );
}
