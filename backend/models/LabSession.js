const mongoose = require('mongoose');

const labSessionSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    match: [/^SESS-[A-Z0-9]{6}$/, 'Session ID must follow format SESS-XXXXXX']
  },
  studentId: {
    type: String,
    required: true,
    trim: true,
    match: [/^STU-[0-9]{5}$/, 'Student ID must follow format STU-XXXXX']
  },
  studentName: {
    type: String,
    required: true,
    trim: true
  },
  courseName: {
    type: String,
    required: true,
    trim: true
  },
  department: {
    type: String,
    required: true,
    trim: true
  },
  // Editable fields (only when status is "scheduled")
  experimentSlot: {
    type: String,
    required: true,
    enum: ['Slot-A (9:00 AM - 11:00 AM)', 'Slot-B (11:00 AM - 1:00 PM)', 'Slot-C (2:00 PM - 4:00 PM)', 'Slot-D (4:00 PM - 6:00 PM)']
  },
  labModule: {
    type: String,
    required: true,
    enum: [
      'Physics - Mechanics',
      'Physics - Optics',
      'Chemistry - Organic',
      'Chemistry - Inorganic',
      'Biology - Cell Study',
      'Biology - Genetics',
      'Computer Science - Networking',
      'Computer Science - OS Simulation'
    ]
  },
  // Non-editable fields
  sessionDate: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    required: true,
    enum: ['scheduled', 'completed', 'cancelled'],
    default: 'scheduled'
  },
  instructor: {
    type: String,
    required: true
  },
  labRoom: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

labSessionSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('LabSession', labSessionSchema);
