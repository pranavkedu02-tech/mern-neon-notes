import { useEffect } from 'react';
import Icon from './Icon';

function ConfirmModal({
  isOpen,
  title,
  description,
  confirmText = 'Confirm',
  isDanger = false,
  onConfirm,
  onCancel,
  loading,
}) {
  useEffect(() => {
    const closeWithEscape = (event) => {
      if (event.key === 'Escape' && !loading) {
        onCancel();
      }
    };

    document.addEventListener('keydown', closeWithEscape);

    return () => {
      document.removeEventListener('keydown', closeWithEscape);
    };
  }, [loading, onCancel]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onMouseDown={onCancel}>
      <section
        className="confirm-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={onCancel}
          disabled={loading}
          aria-label="Close dialog"
        >
          <Icon name="close" size={19} />
        </button>

        <div className={`confirm-icon ${isDanger ? 'confirm-danger' : ''}`}>
          <Icon name={isDanger ? 'trash' : 'archive'} size={23} />
        </div>

        <h2 id="confirm-modal-title">{title}</h2>
        <p>{description}</p>

        <div className="modal-actions">
          <button onClick={onCancel} disabled={loading} className="secondary-btn">
            Cancel
          </button>

          <button
            onClick={onConfirm}
            disabled={loading}
            className={isDanger ? 'danger-btn' : 'primary-btn'}
          >
            {loading ? 'Please wait...' : confirmText}
          </button>
        </div>
      </section>
    </div>
  );
}

export default ConfirmModal;