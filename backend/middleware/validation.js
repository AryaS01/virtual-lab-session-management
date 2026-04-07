const { body, validationResult } = require('express-validator');

// Validate search inputs
const validateSearch = [
  body('sessionId')
    .trim()
    .notEmpty().withMessage('Session ID is required')
    .matches(/^SESS-[A-Z0-9]{6}$/).withMessage('Session ID must follow format SESS-XXXXXX (e.g., SESS-AB1234)'),

  body('studentId')
    .trim()
    .notEmpty().withMessage('Student ID is required')
    .matches(/^STU-[0-9]{5}$/).withMessage('Student ID must follow format STU-XXXXX (e.g., STU-10001)'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array().map(e => e.msg)
      });
    }
    next();
  }
];

// Validate update inputs
const validateUpdate = [
  body('experimentSlot')
    .optional()
    .isIn([
      'Slot-A (9:00 AM - 11:00 AM)',
      'Slot-B (11:00 AM - 1:00 PM)',
      'Slot-C (2:00 PM - 4:00 PM)',
      'Slot-D (4:00 PM - 6:00 PM)'
    ]).withMessage('Invalid experiment slot selected'),

  body('labModule')
    .optional()
    .isIn([
      'Physics - Mechanics',
      'Physics - Optics',
      'Chemistry - Organic',
      'Chemistry - Inorganic',
      'Biology - Cell Study',
      'Biology - Genetics',
      'Computer Science - Networking',
      'Computer Science - OS Simulation'
    ]).withMessage('Invalid lab module selected'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array().map(e => e.msg)
      });
    }
    next();
  }
];

module.exports = { validateSearch, validateUpdate };
