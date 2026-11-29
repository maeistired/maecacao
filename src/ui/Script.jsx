/** Handwritten accent text (signature, "you"). Usually decorative: pass aria-hidden. */
export default function Script({ children, size = 40, ...props }) {
  return (
    <span style={{ fontFamily: "var(--font-script)", fontSize: size, lineHeight: 1, color: "var(--ink)" }} {...props}>
      {children}
    </span>
  );
}
