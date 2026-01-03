import React, { useState, useEffect } from 'react';
import { X, Save, User, Mail, Hash, BookOpen, Calendar } from 'lucide-react';

const StudentForm = ({ student, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        grade: '',
        rollNumber: '',
        email: ''
    });

    useEffect(() => {
        if (student) {
            setFormData(student);
        }
    }, [student]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="glass-card" style={{ padding: '2rem', maxWidth: '500px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3>{student ? 'Edit Student' : 'Add New Student'}</h3>
                <button onClick={onCancel} className="btn btn-ghost" style={{ padding: '0.25rem' }}>
                    <X size={20} />
                </button>
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={inputGroupStyle}>
                    <label style={labelStyle}><User size={16} /> Name</label>
                    <input name="name" value={formData.name} onChange={handleChange} required placeholder="Full Name" />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div style={inputGroupStyle}>
                        <label style={labelStyle}><Calendar size={16} /> Age</label>
                        <input name="age" type="number" value={formData.age} onChange={handleChange} required placeholder="20" />
                    </div>
                    <div style={inputGroupStyle}>
                        <label style={labelStyle}><BookOpen size={16} /> Grade</label>
                        <input name="grade" value={formData.grade} onChange={handleChange} required placeholder="A" />
                    </div>
                </div>
                <div style={inputGroupStyle}>
                    <label style={labelStyle}><Hash size={16} /> Roll Number</label>
                    <input name="rollNumber" value={formData.rollNumber} onChange={handleChange} required placeholder="S101" />
                </div>
                <div style={inputGroupStyle}>
                    <label style={labelStyle}><Mail size={16} /> Email</label>
                    <input name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com" />
                </div>
                <div style={{ marginTop: '0.5rem', display: 'flex', gap: '1rem' }}>
                    <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                        <Save size={18} /> Save Record
                    </button>
                </div>
            </form>
        </div>
    );
};

const inputGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
};

const labelStyle = {
    fontSize: '0.875rem',
    color: 'var(--text-muted)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
};

export default StudentForm;
