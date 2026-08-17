import express from 'express';
import Note from '../models/Note.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

const allowedColors = ['cyan', 'violet', 'pink', 'orange', 'green'];

const getOwnedNote = async (noteId, userId) => {
  return Note.findOne({
    _id: noteId,
    user: userId,
  });
};

// Get active notes
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { view = 'active' } = req.query;

    const filter = {
      user: req.userId,
      isDeleted: false,
    };

    if (view === 'archived') {
      filter.isArchived = true;
    } else {
      filter.isArchived = false;
    }

    const notes = await Note.find(filter).sort({
      isPinned: -1,
      updatedAt: -1,
    });

    res.json(notes);
  } catch (error) {
    console.error('Get notes error:', error);
    res.status(500).json({ message: 'Unable to load notes' });
  }
});

// Get trashed notes
router.get('/trash', authMiddleware, async (req, res) => {
  try {
    const notes = await Note.find({
      user: req.userId,
      isDeleted: true,
    }).sort({ updatedAt: -1 });

    res.json(notes);
  } catch (error) {
    console.error('Get trash error:', error);
    res.status(500).json({ message: 'Unable to load trash' });
  }
});

// Create note
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, content, color } = req.body;

    if (!title?.trim() || !content?.trim()) {
      return res.status(400).json({
        message: 'Title and content are required',
      });
    }

    if (color && !allowedColors.includes(color)) {
      return res.status(400).json({
        message: 'Invalid note color',
      });
    }

    const note = await Note.create({
      user: req.userId,
      title: title.trim(),
      content: content.trim(),
      color: color || 'cyan',
    });

    res.status(201).json(note);
  } catch (error) {
    console.error('Create note error:', error);
    res.status(500).json({ message: 'Unable to create note' });
  }
});

// Update note text or color
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { title, content, color } = req.body;

    if (!title?.trim() || !content?.trim()) {
      return res.status(400).json({
        message: 'Title and content are required',
      });
    }

    if (color && !allowedColors.includes(color)) {
      return res.status(400).json({
        message: 'Invalid note color',
      });
    }

    const note = await getOwnedNote(req.params.id, req.userId);

    if (!note || note.isDeleted) {
      return res.status(404).json({ message: 'Note not found' });
    }

    note.title = title.trim();
    note.content = content.trim();
    note.color = color || note.color;

    await note.save();

    res.json(note);
  } catch (error) {
    console.error('Update note error:', error);
    res.status(500).json({ message: 'Unable to update note' });
  }
});

// Pin / unpin a note
router.patch('/:id/pin', authMiddleware, async (req, res) => {
  try {
    const note = await getOwnedNote(req.params.id, req.userId);

    if (!note || note.isDeleted) {
      return res.status(404).json({ message: 'Note not found' });
    }

    note.isPinned = !note.isPinned;
    await note.save();

    res.json(note);
  } catch (error) {
    console.error('Pin note error:', error);
    res.status(500).json({ message: 'Unable to update note' });
  }
});

// Archive / unarchive a note
router.patch('/:id/archive', authMiddleware, async (req, res) => {
  try {
    const note = await getOwnedNote(req.params.id, req.userId);

    if (!note || note.isDeleted) {
      return res.status(404).json({ message: 'Note not found' });
    }

    note.isArchived = !note.isArchived;

    if (note.isArchived) {
      note.isPinned = false;
    }

    await note.save();

    res.json(note);
  } catch (error) {
    console.error('Archive note error:', error);
    res.status(500).json({ message: 'Unable to update note' });
  }
});

// Move note to trash
router.patch('/:id/trash', authMiddleware, async (req, res) => {
  try {
    const note = await getOwnedNote(req.params.id, req.userId);

    if (!note || note.isDeleted) {
      return res.status(404).json({ message: 'Note not found' });
    }

    note.isDeleted = true;
    note.isPinned = false;
    await note.save();

    res.json(note);
  } catch (error) {
    console.error('Trash note error:', error);
    res.status(500).json({ message: 'Unable to move note to trash' });
  }
});

// Restore a note from trash
router.patch('/:id/restore', authMiddleware, async (req, res) => {
  try {
    const note = await getOwnedNote(req.params.id, req.userId);

    if (!note || !note.isDeleted) {
      return res.status(404).json({ message: 'Deleted note not found' });
    }

    note.isDeleted = false;
    note.isArchived = false;
    await note.save();

    res.json(note);
  } catch (error) {
    console.error('Restore note error:', error);
    res.status(500).json({ message: 'Unable to restore note' });
  }
});

// Permanently delete a note
router.delete('/:id/permanent', authMiddleware, async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
      isDeleted: true,
    });

    if (!note) {
      return res.status(404).json({ message: 'Deleted note not found' });
    }

    res.json({ message: 'Note permanently deleted' });
  } catch (error) {
    console.error('Permanent delete error:', error);
    res.status(500).json({ message: 'Unable to delete note permanently' });
  }
});

export default router;