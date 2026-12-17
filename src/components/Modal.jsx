import { useEffect, useRef } from 'react';
import Icon from './Icon';

// Uses the browser's <dialog>, which handles focus and the Escape key for us.
export default function Modal({ title, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, []);
  return (
    <dialog ref={ref} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === ref.current) onClose(); }} aria-label={title}
      className="m-auto w-[min(34rem,calc(100%-2rem))] rounded-2xl p-6 text-navy-900 backdrop:bg-navy-900/60">
      <div className="mb-4 flex items-start justify-between gap-3">
        <h2 className="text-2xl font-bold">{title}</h2>
        <button type="button" onClick={onClose} aria-label="Close" className="cursor-pointer rounded p-1"><Icon name="close" /></button>
      </div>
      {children}
    </dialog>
  );
}
