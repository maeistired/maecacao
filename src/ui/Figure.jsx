import ImageFrame from "./ImageFrame";
import Icon from "./Icon";
import s from "./Figure.module.css";

/**
 * Image with an optional caption; `lifted` adds a soft shadow so a page reads as a physical sheet.
 * With `onOpen`, the image becomes a button that opens it larger (the project image viewer).
 */
export default function Figure({ src, alt, ratio, caption, lifted = false, onOpen }) {
  const frame = <ImageFrame src={src} alt={alt} ratio={ratio} />;
  return (
    <figure className={`${s.figure} ${lifted ? s.lifted : ""}`}>
      {onOpen && src ? (
        <button type="button" className={`${s.media} ${s.zoom}`} onClick={onOpen} aria-haspopup="dialog">
          {frame}
          <span className={s.badge}>
            <Icon name="zoomIn" size={18} />
            <span className="sr-only">View larger</span>
          </span>
        </button>
      ) : (
        <div className={s.media}>{frame}</div>
      )}
      {caption && <figcaption className={s.caption}>{caption}</figcaption>}
    </figure>
  );
}
