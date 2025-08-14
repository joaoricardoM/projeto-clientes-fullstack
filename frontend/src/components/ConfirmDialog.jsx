
import { createPortal } from "react-dom";
export default function ConfirmDialog({ open, title, message, confirmText="Confirmar", cancelText="Cancelar", onConfirm, onCancel }){
  if(!open) return null;
  return createPortal(
    <div className="modal-overlay" onMouseDown={onCancel}>
      <div className="modal" onMouseDown={(e)=>e.stopPropagation()} role="dialog" aria-modal="true">
        <h3>{title || "Confirmar ação"}</h3>
        <p>{message || "Tem certeza?"}</p>
        <div className="modal-actions">
          <button className="btn" onClick={onCancel}>{cancelText}</button>
          <button className="btn btn-danger" onClick={onConfirm}>{confirmText}</button>
        </div>
      </div>
    </div>,
    document.body
  );
}
