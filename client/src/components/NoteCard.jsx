import Icon from './Icon';

function NoteCard({
  note,
  index,
  view,
  onEdit,
  onPin,
  onArchive,
  onTrash,
  onRestore,
  onPermanentDelete,
}) {
    const updatedDate = new Date(note.updatedAt).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <article
  className={`note-card note-${note.color || 'cyan'}`}
  style={{ animationDelay: `${Math.min(index * 60, 360)}ms` }}
>
      <div className="note-card-top">
        <div className="note-badges">
          {note.isPinned && (
            <span className="pin-badge">
              <Icon name="pin" size={13} />
              PINNED
            </span>
          )}

          <span className="note-label">NOTE</span>
        </div>

        <div className="note-actions">
          {view === 'active' && (
            <>
              <button onClick={() => onPin(note)} title="Pin note">
                <Icon name="pin" size={17} />
              </button>

              <button onClick={() => onEdit(note)} title="Edit note">
                <Icon name="edit" size={17} />
              </button>

              <button onClick={() => onArchive(note)} title="Archive note">
                <Icon name="archive" size={17} />
              </button>

              <button
                onClick={() => onTrash(note)}
                title="Move note to trash"
                className="action-danger"
              >
                <Icon name="trash" size={17} />
              </button>
            </>
          )}

          {view === 'archived' && (
            <>
              <button onClick={() => onEdit(note)} title="Edit note">
                <Icon name="edit" size={17} />
              </button>

              <button onClick={() => onArchive(note)} title="Unarchive note">
                <Icon name="restore" size={17} />
              </button>

              <button
                onClick={() => onTrash(note)}
                title="Move note to trash"
                className="action-danger"
              >
                <Icon name="trash" size={17} />
              </button>
            </>
          )}

          {view === 'trash' && (
            <>
              <button onClick={() => onRestore(note)} title="Restore note">
                <Icon name="restore" size={17} />
              </button>

              <button
                onClick={() => onPermanentDelete(note)}
                title="Delete permanently"
                className="action-danger"
              >
                <Icon name="trash" size={17} />
              </button>
            </>
          )}
        </div>
      </div>

      <h3>{note.title}</h3>

      <p className="note-content">{note.content}</p>

      <div className="note-bottom">
        <span>Updated {updatedDate}</span>
        <span className={`note-color-indicator color-${note.color || 'cyan'}`} />
      </div>
    </article>
  );
}

export default NoteCard;