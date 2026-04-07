require('dotenv').config();
const mongoose = require('mongoose');
const LabSession = require('./models/LabSession');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/virtual_lab_db';

const sampleSessions = [
  {
    sessionId: 'SESS-AB1234',
    studentId: 'STU-10001',
    studentName: 'Arjun Rajan',
    courseName: 'B.Tech Computer Science',
    department: 'Computer Science & Engineering',
    experimentSlot: 'Slot-A (9:00 AM - 11:00 AM)',
    labModule: 'Computer Science - Networking',
    sessionDate: new Date('2025-05-15'),
    status: 'scheduled',
    instructor: 'Dr. Priya Nair',
    labRoom: 'VL-101'
  },
  {
    sessionId: 'SESS-CD5678',
    studentId: 'STU-10002',
    studentName: 'Meenakshi Suresh',
    courseName: 'B.Sc Physics',
    department: 'Physics',
    experimentSlot: 'Slot-B (11:00 AM - 1:00 PM)',
    labModule: 'Physics - Optics',
    sessionDate: new Date('2025-05-16'),
    status: 'scheduled',
    instructor: 'Prof. Ramesh Kumar',
    labRoom: 'VL-202'
  },
  {
    sessionId: 'SESS-EF9012',
    studentId: 'STU-10003',
    studentName: 'Vikram Chandran',
    courseName: 'B.Tech Biotechnology',
    department: 'Biotechnology',
    experimentSlot: 'Slot-C (2:00 PM - 4:00 PM)',
    labModule: 'Biology - Genetics',
    sessionDate: new Date('2025-04-10'),
    status: 'completed',
    instructor: 'Dr. Lakshmi Iyer',
    labRoom: 'VL-303'
  },
  {
    sessionId: 'SESS-GH3456',
    studentId: 'STU-10004',
    studentName: 'Divya Menon',
    courseName: 'B.Sc Chemistry',
    department: 'Chemistry',
    experimentSlot: 'Slot-D (4:00 PM - 6:00 PM)',
    labModule: 'Chemistry - Organic',
    sessionDate: new Date('2025-03-25'),
    status: 'cancelled',
    instructor: 'Dr. Senthil Raj',
    labRoom: 'VL-404'
  },
  {
    sessionId: 'SESS-IJ7890',
    studentId: 'STU-10005',
    studentName: 'Karthik Balaji',
    courseName: 'B.Tech Computer Science',
    department: 'Computer Science & Engineering',
    experimentSlot: 'Slot-A (9:00 AM - 11:00 AM)',
    labModule: 'Computer Science - OS Simulation',
    sessionDate: new Date('2025-05-20'),
    status: 'scheduled',
    instructor: 'Dr. Priya Nair',
    labRoom: 'VL-101'
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');
    await LabSession.deleteMany({});
    const inserted = await LabSession.insertMany(sampleSessions);
    console.log(`✅ Seeded ${inserted.length} lab sessions`);
    console.log('\nSample credentials to test:');
    sampleSessions.forEach(s => {
      console.log(`  Session ID: ${s.sessionId} | Student ID: ${s.studentId} | Status: ${s.status}`);
    });
    await mongoose.disconnect();
    console.log('\nDone. Database ready.');
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
