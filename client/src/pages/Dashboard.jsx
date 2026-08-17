import { useEffect, useMemo, useState } from 'react';
import AppShell from '../components/AppShell';
import ConfirmModal from '../components/ConfirmModal';
import Icon from '../components/Icon';
import NoteCard from '../components/NoteCard';
import NoteComposer from '../components/NoteComposer';
import NoteEditorModal from '../components/NoteEditorModal';
import Toast from '../components/Toast';
import {
  createNote,
  getNotes,
  getTrashNotes,
  moveNoteToTrash,
  permanentlyDeleteNote,
  restoreNote,
  toggleArchiveNote,
  togglePinNote,
  updateNote,
} from '../services/api';

function Dashboard() {
  const [activeView, setActiveView] = useState('active');
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('updated');
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editorNote, setEditorNote] = useState(null);
  const [toast, setToast] = useState(null);
  const [confirmData, setConfirmData] = useState(null);
  const [confirmLoading, setConfirmLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const firstName = (user.name || 'there').split(' ')[0];

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const loadNotes = async (view = activeView) => {
    try {
      setLoading(true);

      const response =
        view === 'trash' ? await getTrashNotes() : await getNotes(view);

      setNotes(response.data);
    } catch (error) {
      showToast(
        error.response?.data?.message || 'Unable to load notes',
        'error'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setSearch('');
    loadNotes(activeView);
  }, [activeView]);

  const visibleNotes = useMemo(() => {
    const query = search.trim().toLowerCase();

    let result = notes.filter((note) => {
      if (!query) return true;

      return (
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query)
      );
    });

    result = [...result].sort((a, b) => {
      if (sort === 'title') {
        return a.title.localeCompare(b.title);
      }

      if (sort === 'oldest') {
        return new Date(a.updatedAt) - new Date(b.updatedAt);
      }

      if (activeView === 'active' && a.isPinned !== b.isPinned) {
        return a.isPinned ? -1 : 1;
      }

      return new Date(b.updatedAt) - new Date(a.updatedAt);
    });

    return result;
  }, [notes, search, sort, activeView]);

  const createNewNote = async (data) => {
    try {
      setCreating(true);
      const response = await createNote(data);
      setNotes((current) => [response.data, ...current]);
      showToast('Note added successfully');
      return true;
    } catch (error) {
      showToast(
        error.response?.data?.message || 'Unable to add note',
        'error'
      );
      return false;
    } finally {
      setCreating(false);
    }
  };

  const saveEditedNote = async (noteId, data) => {
    try {
      setSaving(true);
      const response = await updateNote(noteId, data);

      setNotes((current) =>
        current.map((note) => (note._id === noteId ? response.data : note))
      );

      setEditorNote(null);
      showToast('Changes saved');
    } catch (error) {
      showToast(
        error.response?.data?.message || 'Unable to save changes',
        'error'
      );
    } finally {
      setSaving(false);
    }
  };

  const pinNote = async (note) => {
    try {
      const response = await togglePinNote(note._id);

      setNotes((current) =>
        current.map((item) => (item._id === note._id ? response.data : item))
      );

      showToast(response.data.isPinned ? 'Note pinned' : 'Note unpinned');
    } catch {
      showToast('Unable to update pin status', 'error');
    }
  };

  const archiveNote = async (note) => {
    try {
      await toggleArchiveNote(note._id);
      setNotes((current) => current.filter((item) => item._id !== note._id));
      showToast(
        activeView === 'archived' ? 'Note moved back to notes' : 'Note archived'
      );
    } catch {
      showToast('Unable to archive note', 'error');
    }
  };

  const moveToTrash = (note) => {
    setConfirmData({
      title: 'Move note to trash?',
      description: `"${note.title}" will be moved to Trash. You can restore it later.`,
      confirmText: 'Move to trash',
      isDanger: true,
      action: async () => {
        const response = await moveNoteToTrash(note._id);
        setNotes((current) =>
          current.filter((item) => item._id !== response.data._id)
        );
        showToast('Note moved to trash');
      },
    });
  };

  const restoreFromTrash = async (note) => {
    try {
      await restoreNote(note._id);
      setNotes((current) => current.filter((item) => item._id !== note._id));
      showToast('Note restored to My Notes');
    } catch {
      showToast('Unable to restore note', 'error');
    }
  };

  const removePermanently = (note) => {
    setConfirmData({
      title: 'Delete note permanently?',
      description: `"${note.title}" will be deleted forever. This action cannot be undone.`,
      confirmText: 'Delete permanently',
      isDanger: true,
      action: async () => {
        await permanentlyDeleteNote(note._id);
        setNotes((current) => current.filter((item) => item._id !== note._id));
        showToast('Note permanently deleted');
      },
    });
  };

  const runConfirmedAction = async () => {
    if (!confirmData?.action) return;

    try {
      setConfirmLoading(true);
      await confirmData.action();
      setConfirmData(null);
    } catch (error) {
      showToast(
        error.response?.data?.message || 'Action could not be completed',
        'error'
      );
    } finally {
      setConfirmLoading(false);
    }
  };

  const viewDetails = {
    active: {
      eyebrow: 'YOUR WORKSPACE',
      title: `Welcome back, ${firstName}.`,
      description: 'Capture ideas, stay organised, and focus on what matters.',
      emptyTitle: 'Your workspace is ready',
      emptyDescription: 'Create your first note and turn ideas into action.',
    },
    archived: {
      eyebrow: 'ARCHIVED NOTES',
      title: 'Your archive.',
      description: 'Keep completed or inactive notes safely out of the way.',
      emptyTitle: 'Nothing archived yet',
      emptyDescription: 'Archived notes will appear here.',
    },
    trash: {
      eyebrow: 'TRASH',
      title: 'Recently deleted.',
      description: 'Restore a note when you need it, or delete it permanently.',
      emptyTitle: 'Trash is empty',
      emptyDescription: 'Notes moved to trash will appear here.',
    },
  };

  const currentView = viewDetails[activeView];

  return (
    <AppShell
      activeView={activeView}
      setActiveView={setActiveView}
      user={user}
    >
      <div className="dashboard-content">
        <section className="hero-section">
          <div>
            <p className="eyebrow">{currentView.eyebrow}</p>
            <h1>{currentView.title}</h1>
            <p>{currentView.description}</p>
          </div>

          <div className="stat-box">
            <span>TOTAL IN VIEW</span>
            <strong>{notes.length.toString().padStart(2, '0')}</strong>
            <small>{activeView === 'active' ? 'Active notes' : `${activeView} notes`}</small>
          </div>
        </section>

        {activeView === 'active' && (
          <NoteComposer onCreate={createNewNote} loading={creating} />
        )}

        <section className="notes-panel">
          <div className="notes-panel-head">
            <div>
              <p className="eyebrow">COLLECTION</p>
              <h2>
                {activeView === 'active'
                  ? 'Recent notes'
                  : activeView === 'archived'
                    ? 'Archived notes'
                    : 'Trash'}
              </h2>
            </div>

            <div className="toolbar">
              <label className="search-field">
                <Icon name="search" size={17} />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search notes..."
                />
              </label>

              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="sort-select"
                aria-label="Sort notes"
              >
                <option value="updated">Recently updated</option>
                <option value="oldest">Oldest first</option>
                <option value="title">Title A-Z</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="empty-state">
              <div className="spinner" />
              <h3>Loading your notes...</h3>
            </div>
          ) : visibleNotes.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <Icon name={activeView === 'trash' ? 'trash' : 'note'} size={28} />
              </div>
              <h3>{search ? 'No matching notes found' : currentView.emptyTitle}</h3>
              <p>
                {search
                  ? 'Try a different word or clear your search.'
                  : currentView.emptyDescription}
              </p>

              {search && (
                <button className="secondary-btn" onClick={() => setSearch('')}>
                  Clear search
                </button>
              )}
            </div>
          ) : (
            <div className="notes-grid">
              {visibleNotes.map((note, index) => (
  <NoteCard
    key={note._id}
    note={note}
    index={index}
    view={activeView}
    onEdit={setEditorNote}
    onPin={pinNote}
    onArchive={archiveNote}
    onTrash={moveToTrash}
    onRestore={restoreFromTrash}
    onPermanentDelete={removePermanently}
  />
))}
            </div>
          )}
        </section>
      </div>

      <NoteEditorModal
        note={editorNote}
        onClose={() => setEditorNote(null)}
        onSave={saveEditedNote}
        loading={saving}
      />

      <ConfirmModal
        isOpen={Boolean(confirmData)}
        title={confirmData?.title}
        description={confirmData?.description}
        confirmText={confirmData?.confirmText}
        isDanger={confirmData?.isDanger}
        onConfirm={runConfirmedAction}
        onCancel={() => !confirmLoading && setConfirmData(null)}
        loading={confirmLoading}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </AppShell>
  );
}

export default Dashboard;