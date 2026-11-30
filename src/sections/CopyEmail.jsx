import { useEffect, useState } from "react";
import { Icon } from "../ui";

/** Copies the e-mail address; says "Copied" for two seconds and announces it to screen readers. */
export default function CopyEmail({ email, className }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);
  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => navigator.clipboard?.writeText(email).then(() => setCopied(true), () => {})}
      >
        <Icon name={copied ? "check" : "copy"} />
        <span>{copied ? "Copied" : "Copy"}</span>
      </button>
      <span className="sr-only" aria-live="polite">{copied ? "E-mail address copied" : ""}</span>
    </>
  );
}
