const express = require('express');
const router = express.Router();
const LabSession = require('../models/LabSession');
const { validateSearch, validateUpdate } = require('../middleware/validation');

/**
 * POST /api/sessions/search
 * Search for a session using sessionId + studentId
 */
router.post('/search', validateSearch, async (req, res) => {
  try {
    const { sessionId, studentId } = req.body;

    const session = await LabSession.findOne({
      sessionId: sessionId.trim().toUpperCase(),
      studentId: studentId.trim().toUpperCase()
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'No record found. The Session ID and Student ID combination does not exist.'
      });
    }

    // Store in session for subsequent update request
    req.session.lastSearchedSessionId = session.sessionId;
    req.session.lastSearchedStudentId = session.studentId;

    return res.status(200).json({
      success: true,
      data: session
    });
  } catch (err) {
    console.error('Search error:', err);
    return res.status(500).json({
      success: false,
      message: 'Internal server error during search.'
    });
  }
});

/**
 * PUT /api/sessions/update/:sessionId
 * Update experimentSlot and/or labModule — only if status is "scheduled"
 */
router.put('/update/:sessionId', validateUpdate, async (req, res) => {
  try {
    const { sessionId } = req.params;
    const { studentId, experimentSlot, labModule } = req.body;

    if (!studentId) {
      return res.status(400).json({
        success: false,
        message: 'Student ID is required to authorize the update.'
      });
    }

    // Find the session
    const session = await LabSession.findOne({
      sessionId: sessionId.trim().toUpperCase(),
      studentId: studentId.trim().toUpperCase()
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Record not found. Cannot perform update.',
        redirectTo: 'failure'
      });
    }

    // Business rule: only update if status is "scheduled"
    if (session.status !== 'scheduled') {
      return res.status(403).json({
        success: false,
        message: `Update not permitted. The session status is "${session.status}". Only sessions with status "scheduled" can be modified.`,
        redirectTo: 'failure',
        currentStatus: session.status
      });
    }

    // Only allow updating permitted fields
    const updateFields = {};
    if (experimentSlot) updateFields.experimentSlot = experimentSlot;
    if (labModule) updateFields.labModule = labModule;

    if (Object.keys(updateFields).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields provided for update.'
      });
    }

    updateFields.updatedAt = new Date();

    const updatedSession = await LabSession.findOneAndUpdate(
      { sessionId: session.sessionId },
      { $set: updateFields },
      { new: true, runValidators: true }
    );

    return res.status(200).json({
      success: true,
      message: 'Session updated successfully.',
      redirectTo: 'success',
      data: updatedSession
    });
  } catch (err) {
    console.error('Update error:', err);
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Validation failed: ' + Object.values(err.errors).map(e => e.message).join(', ')
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Internal server error during update.'
    });
  }
});

module.exports = router;
