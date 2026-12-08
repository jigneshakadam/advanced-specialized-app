import mongoose, { Schema } from 'mongoose'

const taskSchema = new Schema({
  clientId: { type: String, default: undefined },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, default: '' },
  status: { type: String, enum: ['TODO', 'IN_PROGRESS', 'DONE'], default: 'TODO' },
  priority: { type: String, enum: ['LOW', 'MEDIUM', 'HIGH'], default: 'MEDIUM' }
}, { timestamps: true })

taskSchema.index({ clientId: 1 }, { unique: true, sparse: true })
export const TaskModel = mongoose.models.Task || mongoose.model('Task', taskSchema)
