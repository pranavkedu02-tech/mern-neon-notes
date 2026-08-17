import { useEffect, useState } from 'react';
import Icon from './Icon';

const colors = ['cyan', 'violet', 'pink', 'orange', 'green'];

function NoteEditorModal({ note, onClose, onSave, loading }) {
  const [form, setForm] = useState({
    title: '',
    content: '',
    color: 'cyan',
  });

  useEffect(() => {
    if (note) {
      setForm({
        title: note.title || '',
        content: note.content || '',
        color: note.color || 'cyan',
      });
    }
  }, [note]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape' && !loading) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [loading, onClose]);

  if (!note) return null;

  const handleSubmit = async (event) => {
    event.preventDefault();

    await onSave(note._id, {
      title: form.title,
      content: form.content,
      color: form.color,
    });
  };

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <section
        className="editor-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-note-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="editor-modal-head">
          <div>
            <p className="eyebrow">EDIT NOTE</p>
            <h2 id="edit-note-title">Refine your thought</h2>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            disabled={loading}
            aria-label="Close edit note dialog"
          >
            <Icon name="close" size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>
            Title
            <input
              type="text"
              value={form.title}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  title: event.target.value,
                }))
              }
              maxLength={100}
              required
            />
          </label>

          <label>
            Content
            <textarea
              value={form.content}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  content: event.target.value,
                }))
              }
              rows={9}
              maxLength={5000}
              required
            />
          </label>

          <div className="editor-color-row">
            <span>Note color</span>

            <div className="color-picker">
              {colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  className={`color-dot color-${color} ${
                    form.color === color ? 'color-selected' : ''
                  }`}
                  onClick={() =>
                    setForm((current) => ({
                      ...current,
                      color,
                    }))
                  }
                  aria-label={`Select ${color} note color`}
                />
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="secondary-btn"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-btn"
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save changes'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default NoteEditorModal;