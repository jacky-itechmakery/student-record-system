const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');

// @desc    Get attendance for a specific date
// @route   GET /api/attendance
router.get('/', async (req, res) => {
    try {
        const { date } = req.query;
        if (!date) return res.status(400).json({ message: 'Date is required' });

        const startOfDay = new Date(date);
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(date);
        endOfDay.setHours(23, 59, 59, 999);

        const attendance = await Attendance.find({
            date: { $gte: startOfDay, $lte: endOfDay }
        });
        res.json(attendance);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @desc    Update or create attendance records
// @route   POST /api/attendance
router.post('/', async (req, res) => {
    try {
        const { date, records } = req.body; // records: [{ studentId, status }]
        if (!date || !records) return res.status(400).json({ message: 'Date and records are required' });

        const startOfDay = new Date(date);
        startOfDay.setHours(0, 0, 0, 0);

        const bulkOps = records.map(record => ({
            updateOne: {
                filter: { studentId: record.studentId, date: startOfDay },
                update: { status: record.status },
                upsert: true
            }
        }));

        await Attendance.bulkWrite(bulkOps);
        res.json({ message: 'Attendance records updated successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
