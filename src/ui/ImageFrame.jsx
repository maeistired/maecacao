import s from "./ImageFrame.module.css";

/** Image with fixed ratio; renders a neutral placeholder block when src is empty. */
export default function ImageFrame({ src, alt = "", ratio = "4 / 3", shape = "rect", grayscale = false }) {
  return (
    <div className={`${s.frame} ${s[shape]}`} style={{ aspectRatio: ratio }}>
      {src ? <img className={`${s.img} ${grayscale ? s.gray : ""}`} src={src} alt={alt} /> : null}
    </div>
  );
}
