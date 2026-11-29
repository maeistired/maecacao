import s from "./ImageFrame.module.css";

/**
 * Video with a captions track. Renders a decorative placeholder when src is empty.
 * captions: path to a .vtt file.
 */
export default function VideoFrame({ src, captions, title, poster, ratio = "9 / 16" }) {
  return (
    <div className={s.frame} style={{ aspectRatio: ratio }} aria-hidden={src ? undefined : true}>
      {src ? (
        <video className={s.img} src={src} poster={poster} controls preload="metadata" aria-label={title}>
          {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
        </video>
      ) : null}
    </div>
  );
}
