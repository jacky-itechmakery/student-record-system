const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a name']
    },
    age: {
        type: Number,
        required: [true, 'Please add an age']
    },
    grade: {
        type: String,
        required: [true, 'Please add a grade']
    },
    rollNumber: {
        type: String,
        required: [true, 'Please add a roll number'],
        unique: true
    },
    email: {
        type: String,
        required: [true, 'Please add an email'],
        unique: true,
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please add a valid email'
        ]
    },
    address: {
        type: String,
        default: ''
    },
    parentName: {
        type: String,
        default: ''
    },
    parentPhone: {
        type: String,
        default: ''
    },
    dateOfBirth: {
        type: Date
    },
    gender: {
        type: String,
        enum: ['Male', 'Female', 'Other', 'Not Specified'],
        default: 'Not Specified'
    },
    status: {
        type: String,
        enum: ['Active', 'Inactive', 'Suspended'],
        default: 'Active'
    },
    notes: {
        type: String,
        default: ''
    },
    classDay: {
        type: String,
        enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Not Scheduled'],
        default: 'Not Scheduled'
    },
    classTime: {
        type: String,
        default: ''
    },
    nextPaymentDate: {
        type: Date
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Student', studentSchema);
