'use client'

import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export function Viewer({ images, title, start, onClose }) {
  const [i, setI] = useState(start);
  const next = useCallback(() => setI((c) => (c + 1) % images.length), [images.length]);
  const prev = useCallback(() => setI((c) => (c - 1 + images.length) % images.length), [images.length]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, next, prev]);

  return createPortal(
    <div className="viewer" role="dialog" aria-modal="true" aria-label={`${title} photos`} onClick={onClose}>
      <img src={images[i]} alt={`${title}, photo ${i + 1}`} className="viewer-img" onClick={(e) => { e.stopPropagation(); next(); }} />
      <div className="viewer-bar" onClick={(e) => e.stopPropagation()}>
        <span>{title}</span>
        <span className="viewer-count">{i + 1} / {images.length}</span>
        <span className="viewer-nav">
          <button type="button" onClick={prev} aria-label="Previous photo">←</button>
          <button type="button" onClick={next} aria-label="Next photo">→</button>
          <button type="button" onClick={onClose} aria-label="Close">Esc</button>
        </span>
      </div>
    </div>,
    document.body
  );
}

export default function Photos({ title, images }) {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  return (
    <>
      <div className="photos">
        {images.map((src, i) => (
          <button key={src} type="button" className="photo" onClick={() => setOpen(i)} aria-label={`Open ${title} photo ${i + 1}`}>
            <img src={src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      {open !== null && <Viewer images={images} title={title} start={open} onClose={close} />}
    </>
  );
}
