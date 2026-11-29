import ImageFrame from "./ImageFrame";
import s from "./Figure.module.css";

/** Image with an optional caption; `lifted` adds a soft shadow so a page reads as a physical sheet. */
export default function Figure({ src, alt, ratio, caption, lifted = false }) {
  return (
    <figure className={`${s.figure} ${lifted ? s.lifted : ""}`}>
      <div className={s.media}>
        <ImageFrame src={src} alt={alt} ratio={ratio} />
      </div>
      {caption && <figcaption className={s.caption}>{caption}</figcaption>}
    </figure>
  );
}
