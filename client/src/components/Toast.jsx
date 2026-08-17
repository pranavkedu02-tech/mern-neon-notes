import { useEffect } from 'react';
import Icon from './Icon';

function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return undefined;

    const timeout = setTimeout(onClose, 3500);
    return () => clearTimeout(timeout);
  }, [toast, onClose]);

  if (!toast) return null;

  return (
    <div className={`toast toast-${toast.type || 'success'}`} role="status">
      <div className="toast-icon">
        <Icon name={toast.type === 'error' ? 'close' : 'check'} size={16} />
      </div>
      <p>{toast.message}</p>
      <button onClick={onClose} aria-label="Close notification">
        <Icon name="close" size={16} />
      </button>
    </div>
  );
}

export default Toast;