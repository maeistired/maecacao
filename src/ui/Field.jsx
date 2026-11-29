import s from "./Field.module.css";

/** Labeled input. Set `multiline` for a textarea. All other props go to the control. */
export default function Field({ label, hint, multiline = false, ...props }) {
  const Control = multiline ? "textarea" : "input";
  return (
    <label className={s.field}>
      <span className={s.label}>{label}</span>
      <Control className={s.control} rows={multiline ? 4 : undefined} {...props} />
      {hint && <span className={s.hint}>{hint}</span>}
    </label>
  );
}
