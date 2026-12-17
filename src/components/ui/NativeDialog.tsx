import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface NativeDialogProps {
  open: boolean;
  onClose: () => void;
  labelledBy?: string;
  ariaLabel?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Accessible modal wrapper built on native <dialog>.showModal().
 * Provides browser-managed top-layer rendering, inert background, Esc handling,
 * focus return, and outside-click dismissal fallback where closedby="any" is unsupported.
 */
export default function NativeDialog({
  open,
  onClose,
  labelledBy,
  ariaLabel,
  className = '',
  children,
}: NativeDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    // Fallback for browsers without native <dialog closedby="any">
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (!('closedBy' in HTMLDialogElement.prototype)) {
        pressedOutside = isOutside(e);
      }
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (!('closedBy' in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, [onClose]);

  const dialogProps = {
    closedby: 'any',
  } as Record<string, string>;

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      aria-label={!labelledBy ? ariaLabel : undefined}
      {...dialogProps}
      className={`m-auto bg-transparent p-0 max-w-lg w-[calc(100%-2rem)] text-white open:flex open:flex-col ${className}`}
    >
      <div className="relative bg-surface border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl w-full">
        <button
          type="button"
          onClick={onClose}
          aria-label="Închide fereastra"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-gold hover:text-dark text-white flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
        {children}
      </div>
    </dialog>
  );
}
