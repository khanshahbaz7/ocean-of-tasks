import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
  deadline: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    enum: ['not_done', 'in_progress', 'done'],
    default: 'not_done',
  },
  colorProfile: {
    type: String,
    default: 'blue', // Will be randomized on frontend or during creation
  }
}, {
  timestamps: true // Automatically creates createdAt and updatedAt
});

export default mongoose.model('Task', taskSchema);
