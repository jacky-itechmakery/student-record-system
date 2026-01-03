const express = require('express');
const router = express.Router();
const multer = require('multer');
const XLSX = require('xlsx');
const Student = require('../models/Student');

const upload = multer({ storage: multer.memoryStorage() });

// @desc    Get all students
// @route   GET /api/students
router.get('/', async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @desc    Get single student
// @route   GET /api/students/:id
router.get('/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) return res.status(404).json({ message: 'Student not found' });
        res.json(student);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @desc    Create a student
// @route   POST /api/students
router.post('/', async (req, res) => {
    try {
        const student = new Student(req.body);
        const newStudent = await student.save();
        res.status(201).json(newStudent);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// @desc    Update a student
// @route   PUT /api/students/:id
router.put('/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!student) return res.status(404).json({ message: 'Student not found' });
        res.json(student);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// @desc    Delete a student
// @route   DELETE /api/students/:id
router.delete('/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) return res.status(404).json({ message: 'Student not found' });
        res.json({ message: 'Student deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @desc    Import students from Excel
// @route   POST /api/students/import
router.post('/import', upload.single('file'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

        const workbook = XLSX.read(req.file.buffer, { type: 'buffer' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const data = XLSX.utils.sheet_to_json(worksheet);

        const studentsToInsert = data.map((row, index) => {
            const rawRoll = row['__EMPTY'];
            const rollNumber = rawRoll ? String(rawRoll).trim() : `IMP_${Date.now()}_${index}`;

            return {
                name: (row['Name'] || row['Full name '] || 'Unknown').trim(),
                age: parseInt(row['Age']) || 0,
                grade: 'Imported',
                rollNumber: rollNumber,
                email: `student_${rollNumber.replace(/\s+/g, '_')}@example.com`
            };
        });

        // Use insertMany with ordered: false to skip duplicates
        await Student.insertMany(studentsToInsert, { ordered: false });

        res.status(200).json({ message: `Successfully processed ${studentsToInsert.length} records.` });
    } catch (err) {
        // Even if some duplicates are skipped, we might get a BulkWriteError
        if (err.name === 'BulkWriteError' || err.code === 11000) {
            return res.status(200).json({ message: 'Import completed with some duplicates skipped.' });
        }
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
