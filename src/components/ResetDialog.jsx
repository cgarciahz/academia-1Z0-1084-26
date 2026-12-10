import { useEffect, useRef } from 'react';

export default function ResetDialog({ open, onCancel, onConfirm }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleClose = () => {
    const dialog = dialogRef.current;
    const choice = dialog?.returnValue || '';
    if (dialog) dialog.returnValue = '';

    if (choice === 'confirm') {
      onConfirm();
    } else {
      onCancel();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="quest-dialog reset-dialog"
      aria-labelledby="reset-dialog-title"
      onClose={handleClose}
    >
      <div className="reset-dialog-inner">
        <div className="reset-emoji" aria-hidden="true">
          🧹
        </div>
        <h1 id="reset-dialog-title">¿Reiniciar toda tu aventura?</h1>
        <p>
          Se borrarán las fichas aprendidas, los retos superados y las medallas guardadas en este
          navegador. Podrás volver a conquistarlos desde 0%.
        </p>
        <form method="dialog" className="reset-dialog-actions">
          <button type="submit" value="cancel" className="btn-secondary-action" autoFocus>
            Cancelar y conservar
          </button>
          <button type="submit" value="confirm" className="btn-danger-action">
            Sí, reiniciar progreso
          </button>
        </form>
      </div>
    </dialog>
  );
}
