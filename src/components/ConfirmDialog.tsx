import { useEscape } from '../hooks/use-escape';

interface ConfirmDialogProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({ onConfirm, onCancel }: ConfirmDialogProps) {
  useEscape(onCancel);

  return (
    <div className="overlay" onClick={onCancel}>
      <div className="modal max-w-xs p-6 text-center" onClick={(e) => e.stopPropagation()}>
        <p className="confirm-text">Biztosan törlöd ezt a tételt?</p>
        <div className="flex gap-2 justify-center">
          <button onClick={onCancel} className="btn-secondary">
            Mégse
          </button>
          <button onClick={onConfirm} className="btn-danger">
            Törlés
          </button>
        </div>
      </div>
    </div>
  );
}
