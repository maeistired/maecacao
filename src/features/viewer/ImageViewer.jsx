import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "../../ui";
import s from "./ImageViewer.module.css";

const FIT = { s: 1, x: 0, y: 0 };
const STEP = 1.6; // one press of + or −
const PAN = 80; // px per arrow key when zoomed in

/**
 * Full-screen viewer for one project's images. Opens at "fit" (the whole piece on screen), then:
 * + / − buttons or keys, scroll or pinch to zoom toward the pointer, double-click / double-tap to
 * zoom in or back out, drag to move. Arrows (buttons or keys) step through the images; when zoomed
 * in, arrow keys move around the piece instead. Esc or × closes and returns focus to the image.
 * Uses a native <dialog>, so the page behind is inert and focus stays inside.
 */
export default function ImageViewer({ images, index, onIndex, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const stageRef = useRef(null);
  const imgRef = useRef(null);
  const [view, setView] = useState(FIT);
  const [max, setMax] = useState(4);
  const [moving, setMoving] = useState(false); // no easing while a finger or the wheel is driving
  const viewRef = useRef(view);
  viewRef.current = view;
  const pointers = useRef(new Map());
  const gesture = useRef(null);

  const item = images[index];
  const many = images.length > 1;
  const zoomed = view.s > 1.01;

  /** Keeps the piece covering the stage: no panning past its edges, centred when smaller. */
  const clamp = useCallback((v) => {
    const img = imgRef.current;
    const stage = stageRef.current;
    if (!img || !stage || v.s <= 1) return FIT;
    const mx = Math.max(0, (img.offsetWidth * v.s - stage.clientWidth) / 2);
    const my = Math.max(0, (img.offsetHeight * v.s - stage.clientHeight) / 2);
    return { s: v.s, x: Math.min(mx, Math.max(-mx, v.x)), y: Math.min(my, Math.max(-my, v.y)) };
  }, []);

  /** Zooms to scale `next`, keeping the point (px, py) — measured from the stage centre — still. */
  const zoomAt = useCallback(
    (next, px = 0, py = 0, from = viewRef.current) => {
      const ns = Math.min(max, Math.max(1, next));
      const k = ns / from.s;
      setView(clamp({ s: ns, x: px - (px - from.x) * k, y: py - (py - from.y) * k }));
    },
    [clamp, max],
  );

  const fromCentre = (clientX, clientY) => {
    const r = stageRef.current.getBoundingClientRect();
    return [clientX - (r.left + r.width / 2), clientY - (r.top + r.height / 2)];
  };

  const go = useCallback((d) => onIndex((index + d + images.length) % images.length), [index, images.length, onIndex]);

  // Open as a modal; lock the page's scroll while open.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    closeRef.current?.focus();
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    return () => { root.style.overflow = before; };
  }, []);

  // Each image starts at fit.
  useEffect(() => { setView(FIT); }, [index]);

  // Wheel and trackpad pinch (ctrlKey) zoom toward the pointer. Native listener so it can preventDefault.
  useEffect(() => {
    const stage = stageRef.current;
    let timer;
    const onWheel = (e) => {
      e.preventDefault();
      const [px, py] = fromCentre(e.clientX, e.clientY);
      const v = viewRef.current;
      zoomAt(v.s * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)), px, py, v);
      setMoving(true);
      clearTimeout(timer);
      timer = setTimeout(() => setMoving(false), 150);
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => { stage.removeEventListener("wheel", onWheel); clearTimeout(timer); };
  }, [zoomAt]);

  // Re-fit the pan limits when the window changes size.
  useEffect(() => {
    const onResize = () => setView((v) => clamp(v));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [clamp]);

  const onLoad = () => {
    const img = imgRef.current;
    // Allow zooming to at least 4×, or far enough to see the file's full resolution.
    if (img?.offsetWidth) setMax(Math.max(4, (img.naturalWidth / img.offsetWidth) * 1.5));
  };

  const onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const pts = [...pointers.current.values()];
    const v = viewRef.current;
    if (pts.length === 1) gesture.current = { type: "drag", sx: e.clientX, sy: e.clientY, v };
    if (pts.length === 2) {
      const [a, b] = pts;
      gesture.current = {
        type: "pinch",
        dist: Math.hypot(a.x - b.x, a.y - b.y),
        mid: fromCentre((a.x + b.x) / 2, (a.y + b.y) / 2),
        v,
      };
    }
    setMoving(true);
  };

  const onPointerMove = (e) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    if (!g) return;
    if (g.type === "pinch" && pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const [mx, my] = fromCentre((a.x + b.x) / 2, (a.y + b.y) / 2);
      const ns = Math.min(max, Math.max(1, (g.v.s * Math.hypot(a.x - b.x, a.y - b.y)) / g.dist));
      const k = ns / g.v.s;
      setView(clamp({
        s: ns,
        x: g.mid[0] - (g.mid[0] - g.v.x) * k + (mx - g.mid[0]),
        y: g.mid[1] - (g.mid[1] - g.v.y) * k + (my - g.mid[1]),
      }));
    } else if (g.type === "drag" && g.v.s > 1) {
      setView(clamp({ s: g.v.s, x: g.v.x + e.clientX - g.sx, y: g.v.y + e.clientY - g.sy }));
    }
  };

  const onPointerUp = (e) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size === 1) {
      // One finger lifted from a pinch: carry on as a drag from here.
      const [p] = [...pointers.current.values()];
      gesture.current = { type: "drag", sx: p.x, sy: p.y, v: viewRef.current };
    } else if (pointers.current.size === 0) {
      gesture.current = null;
      setMoving(false);
    }
  };

  const onDoubleClick = (e) => {
    if (zoomed) setView(FIT);
    else zoomAt(2.5, ...fromCentre(e.clientX, e.clientY));
  };

  const onKeyDown = (e) => {
    const v = viewRef.current;
    const pan = (dx, dy) => { e.preventDefault(); setView(clamp({ ...v, x: v.x + dx, y: v.y + dy })); };
    switch (e.key) {
      case "ArrowLeft": return zoomed ? pan(PAN, 0) : many && go(-1);
      case "ArrowRight": return zoomed ? pan(-PAN, 0) : many && go(1);
      case "ArrowUp": return zoomed && pan(0, PAN);
      case "ArrowDown": return zoomed && pan(0, -PAN);
      case "+": case "=": return zoomAt(v.s * STEP);
      case "-": case "_": return zoomAt(v.s / STEP);
      case "0": return setView(FIT);
      default:
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className={s.viewer}
      aria-label="Image viewer"
      onClose={onClose}
      onKeyDown={onKeyDown}
    >
      <div className={s.bar}>
        <p className={s.count}>{many && <>{index + 1} <span>of</span> {images.length}</>}</p>
        <div className={s.tools}>
          <button type="button" className={s.tool} onClick={() => zoomAt(view.s / STEP)} disabled={!zoomed} aria-label="Zoom out">
            <Icon name="minus" size={20} />
          </button>
          <span className={s.level} aria-hidden="true">{Math.round(view.s * 100)}%</span>
          <button type="button" className={s.tool} onClick={() => zoomAt(view.s * STEP)} disabled={view.s >= max - 0.01} aria-label="Zoom in">
            <Icon name="plus" size={20} />
          </button>
          <button type="button" className={s.tool} onClick={() => setView(FIT)} disabled={!zoomed} aria-label="Fit to screen">
            <Icon name="fit" size={20} />
          </button>
          <button type="button" className={`${s.tool} ${s.close}`} onClick={() => dialogRef.current.close()} aria-label="Close" ref={closeRef}>
            <Icon name="close" size={20} />
          </button>
        </div>
      </div>

      <div
        ref={stageRef}
        className={`${s.stage} ${zoomed ? s.zoomed : ""} ${moving ? s.moving : ""}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={onDoubleClick}
      >
        <img
          key={item.src}
          ref={imgRef}
          className={s.img}
          src={item.src}
          alt={item.alt ?? ""}
          onLoad={onLoad}
          draggable={false}
          style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})` }}
        />
      </div>

      {many && (
        <>
          <button type="button" className={`${s.nav} ${s.prev}`} onClick={() => go(-1)} aria-label="Previous image">
            <Icon name="chevronLeft" size={24} />
          </button>
          <button type="button" className={`${s.nav} ${s.next}`} onClick={() => go(1)} aria-label="Next image">
            <Icon name="chevronRight" size={24} />
          </button>
        </>
      )}

      <p className={s.caption}>{item.caption}</p>
    </dialog>
  );
}
