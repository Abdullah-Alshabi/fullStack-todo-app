import './ConfirmDialog.css';

export default function ConfirmDialog({ open, title, message, onConfirm, onCancel }) {
  if (!open) return null;

  return (
    <div className="overlay">
      <div className="dialog">
        <h3 className="title">{title || 'Confirm'}</h3>
        <p className="message">{message}</p>

        <div className="actions">
          <button className="btn secondary" onClick={onCancel}>Cancel</button>
          <button className="btn danger" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  );
}