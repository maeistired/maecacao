import s from "./Button.module.css";

/** variant: "solid" | "ghost" | "link". All other props go to <button>. */
export default function Button({ variant = "solid", type = "button", className = "", ...props }) {
  return <button type={type} className={`${s.button} ${s[variant]} ${className}`} {...props} />;
}
