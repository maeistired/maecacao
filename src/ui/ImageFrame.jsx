import s from "./ImageFrame.module.css";

/** Image with fixed ratio; renders a decorative placeholder block when src is empty. */
export default function ImageFrame({ src, alt = "", ratio = "4 / 3", shape = "rect", grayscale = false }) {
  return (
    <div className={`${s.frame} ${s[shape]}`} style={{ aspectRatio: ratio }} aria-hidden={src ? undefined : true}>
      {src ? <img className={`${s.img} ${grayscale ? s.gray : ""}`} src={src} alt={alt} loading="lazy" /> : null}
    </div>
  );
}
