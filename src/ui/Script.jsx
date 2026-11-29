/** Handwritten accent text (signature, "You", "folio"). */
export default function Script({ children, size = 40 }) {
  return (
    <span style={{ fontFamily: "var(--font-script)", fontSize: size, lineHeight: 1, color: "var(--ink)" }}>
      {children}
    </span>
  );
}
