import type { ReactNode } from "react";
import { X } from "lucide-react";

export function Modal({ children, wide = false, onClose }: { children: ReactNode; wide?: boolean; onClose: () => void }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className={`modal-shell ${wide ? "modal-shell-wide" : ""}`}>
        <button onClick={onClose} className="glass-button absolute right-4 top-4 z-10 flex size-10 items-center justify-center" aria-label="Close modal">
          <X className="size-5" />
        </button>
        {children}
      </div>
    </div>
  );
}
