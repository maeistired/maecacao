/** Vertical spacing helper. gap uses the --space-N scale. */
export default function Stack({ gap = 3, children, align }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: `var(--space-${gap})`, alignItems: align }}>
      {children}
    </div>
  );
}
