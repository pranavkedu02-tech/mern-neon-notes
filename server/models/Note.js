import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    content: {
      type: String,
      required: true,
      trim: true,
      maxlength: 5000,
    },
    color: {
      type: String,
      enum: ['cyan', 'violet', 'pink', 'orange', 'green'],
      default: 'cyan',
    },
    isPinned: {
      type: Boolean,
      default: false,
    },
    isArchived: {
      type: Boolean,
      default: false,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

noteSchema.index({ user: 1, isDeleted: 1, isArchived: 1, isPinned: -1, updatedAt: -1 });

const Note = mongoose.model('Note', noteSchema);

export default Note;