import { useState } from 'react';
import Icon from './Icon';

const colors = ['cyan', 'violet', 'pink', 'orange', 'green'];

function NoteComposer({ onCreate, loading }) {
  const [form, setForm] = useState({
    title: '',
    content: '',
    color: 'cyan',
  });

  const submit = async (event) => {
    event.preventDefault();

    const created = await onCreate(form);

    if (created) {
      setForm({
        title: '',
        content: '',
        color: 'cyan',
      });
    }
  };

  return (
    <section className="composer">
      <div className="composer-head">
        <div>
          <p className="eyebrow">QUICK CAPTURE</p>
          <h2>Create a note</h2>
        </div>

        <div className="composer-symbol">
          <Icon name="plus" size={20} />
        </div>
      </div>

      <form onSubmit={submit}>
        <input
          name="title"
          value={form.title}
          onChange={(event) =>
            setForm({ ...form, title: event.target.value })
          }
          placeholder="Note title..."
          maxLength={100}
          required
        />

        <textarea
          name="content"
          value={form.content}
          onChange={(event) =>
            setForm({ ...form, content: event.target.value })
          }
          placeholder="Write your thought here..."
          maxLength={5000}
          rows={5}
          required
        />

        <div className="composer-footer">
          <div className="color-picker">
            <span>Color</span>

            {colors.map((color) => (
              <button
                key={color}
                type="button"
                className={`color-dot color-${color} ${
                  form.color === color ? 'color-selected' : ''
                }`}
                onClick={() => setForm({ ...form, color })}
                aria-label={`Select ${color} note color`}
              />
            ))}
          </div>

          <button className="primary-btn" type="submit" disabled={loading}>
            {loading ? 'Adding...' : 'Add note'}
            {!loading && <Icon name="arrow" size={17} />}
          </button>
        </div>
      </form>
    </section>
  );
}

export default NoteComposer;