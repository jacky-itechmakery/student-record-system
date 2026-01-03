import React, { useState, useEffect } from 'react';
import { ArrowLeft, User, Mail, Hash, BookOpen, Calendar, MapPin, Phone, Shield, FileText, Check, X, Loader2, Clock, CreditCard } from 'lucide-react';
import { getStudent, updateStudent } from '../services/api';

const StudentProfile = ({ studentId, onBack, onUpdate }) => {
    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({});

    useEffect(() => {
        fetchStudent();
    }, [studentId]);

    const fetchStudent = async () => {
        try {
            setLoading(true);
            const res = await getStudent(studentId);
            const data = res.data;
            const cleanData = {
                ...data,
                notes: data.notes || '',
                address: data.address || '',
                parentName: data.parentName || '',
                parentPhone: data.parentPhone || '',
                gender: data.gender || 'Not Specified',
                status: data.status || 'Active',
                classDay: data.classDay || 'Not Scheduled',
                classTime: data.classTime || '',
                nextPaymentDate: data.nextPaymentDate || null
            };
            setStudent(cleanData);
            setFormData(cleanData);
        } catch (err) {
            setError('Failed to fetch student details');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        try {
            console.log('Updating student profile...', formData);
            setLoading(true);
            const res = await updateStudent(studentId, formData);
            console.log('Server response:', res.data);
            setStudent(res.data);
            setIsEditing(false);
            if (onUpdate) onUpdate();
        } catch (err) {
            console.error('Failed to update student profile:', err);
            alert('Failed to update student: ' + (err.response?.data?.message || err.message));
        } finally {
            setLoading(false);
        }
    };

    if (loading && !student) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
                <Loader2 size={40} className="animate-spin" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
                <p style={{ color: 'var(--accent)' }}>{error}</p>
                <button onClick={onBack} className="btn btn-primary" style={{ marginTop: '1rem' }}>
                    <ArrowLeft size={18} /> Back to List
                </button>
            </div>
        );
    }

    return (
        <div style={{ animation: 'fadeIn 0.3s ease' }}>
            {/* Header Actions */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <button onClick={onBack} className="btn btn-ghost">
                    <ArrowLeft size={18} /> Back to Dashboard
                </button>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    {isEditing ? (
                        <>
                            <button onClick={() => setIsEditing(false)} className="btn btn-ghost">
                                <X size={18} /> Cancel
                            </button>
                            <button onClick={handleSave} className="btn btn-primary">
                                <Check size={18} /> Save Changes
                            </button>
                        </>
                    ) : (
                        <button onClick={() => setIsEditing(true)} className="btn btn-primary">
                            <FileText size={18} /> Edit Profile
                        </button>
                    )}
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                {/* Left Column: Summary Card */}
                <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', height: 'fit-content' }}>
                    <div style={{
                        width: '100px',
                        height: '100px',
                        background: 'var(--primary)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1.5rem',
                        fontSize: '2.5rem',
                        color: 'white',
                        fontWeight: 'bold',
                        boxShadow: '0 0 30px rgba(99, 102, 241, 0.4)'
                    }}>
                        {student.name.charAt(0)}
                    </div>
                    <h2 style={{ marginBottom: '0.5rem' }}>{student.name}</h2>
                    <span style={{
                        background: student.status === 'Active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(244, 63, 94, 0.1)',
                        color: student.status === 'Active' ? '#10b981' : '#f43f5e',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '1rem',
                        fontSize: '0.875rem',
                        fontWeight: 500
                    }}>
                        {student.status}
                    </span>

                    <div style={{ marginTop: '2rem', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={infoRowStyle}>
                            <Hash size={16} />
                            <span>{student.rollNumber}</span>
                        </div>
                        <div style={infoRowStyle}>
                            <BookOpen size={16} />
                            <span>Grade {student.grade}</span>
                        </div>
                        <div style={infoRowStyle}>
                            <Calendar size={16} />
                            <span>Age {student.age}</span>
                        </div>
                    </div>
                </div>

                {/* Right Column: Detailed Info Sections */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {/* Detailed Information Section */}
                    <div className="glass-card" style={{ padding: '2rem' }}>
                        <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <User size={20} color="var(--primary)" /> Student Information
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div style={inputGroupStyle}>
                                <label style={labelStyle}>Full Name</label>
                                {isEditing ? (
                                    <input name="name" value={formData.name} onChange={handleChange} />
                                ) : (
                                    <p>{student.name}</p>
                                )}
                            </div>
                            <div style={inputGroupStyle}>
                                <label style={labelStyle}>Email Address</label>
                                {isEditing ? (
                                    <input name="email" value={formData.email} onChange={handleChange} />
                                ) : (
                                    <p>{student.email}</p>
                                )}
                            </div>
                            <div style={inputGroupStyle}>
                                <label style={labelStyle}>Gender</label>
                                {isEditing ? (
                                    <select name="gender" value={formData.gender} onChange={handleChange} className="w-full">
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                        <option value="Not Specified">Not Specified</option>
                                    </select>
                                ) : (
                                    <p>{student.gender}</p>
                                )}
                            </div>
                            <div style={inputGroupStyle}>
                                <label style={labelStyle}>Date of Birth</label>
                                {isEditing ? (
                                    <input
                                        name="dateOfBirth"
                                        type="date"
                                        value={formData.dateOfBirth ? new Date(formData.dateOfBirth).toISOString().split('T')[0] : ''}
                                        onChange={handleChange}
                                    />
                                ) : (
                                    <p>{student.dateOfBirth ? new Date(student.dateOfBirth).toLocaleDateString() : 'N/A'}</p>
                                )}
                            </div>
                        </div>
                        <div style={{ ...inputGroupStyle, marginTop: '1.5rem' }}>
                            <label style={labelStyle}><MapPin size={14} /> Address</label>
                            {isEditing ? (
                                <input name="address" value={formData.address} onChange={handleChange} />
                            ) : (
                                <p>{student.address || 'No address provided'}</p>
                            )}
                        </div>
                    </div>

                    {/* Parent/Guardian Section */}
                    <div className="glass-card" style={{ padding: '2rem' }}>
                        <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Shield size={20} color="var(--secondary)" /> Parent / Guardian Information
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div style={inputGroupStyle}>
                                <label style={labelStyle}>Parent Name</label>
                                {isEditing ? (
                                    <input name="parentName" value={formData.parentName} onChange={handleChange} />
                                ) : (
                                    <p>{student.parentName || 'N/A'}</p>
                                )}
                            </div>
                            <div style={inputGroupStyle}>
                                <label style={labelStyle}>Contact Number</label>
                                {isEditing ? (
                                    <input name="parentPhone" value={formData.parentPhone} onChange={handleChange} />
                                ) : (
                                    <p>{student.parentPhone || 'N/A'}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Schedule & Payments Section */}
                    <div className="glass-card" style={{ padding: '2rem' }}>
                        <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Clock size={20} color="var(--primary)" /> Class Schedule & Payments
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div style={inputGroupStyle}>
                                <label style={labelStyle}>Class Day</label>
                                {isEditing ? (
                                    <select name="classDay" value={formData.classDay} onChange={handleChange} className="w-full">
                                        {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Not Scheduled'].map(day => (
                                            <option key={day} value={day}>{day}</option>
                                        ))}
                                    </select>
                                ) : (
                                    <p>{student.classDay}</p>
                                )}
                            </div>
                            <div style={inputGroupStyle}>
                                <label style={labelStyle}>Class Time</label>
                                {isEditing ? (
                                    <input name="classTime" value={formData.classTime || ''} onChange={handleChange} placeholder="e.g. 10:00 AM" />
                                ) : (
                                    <p>{student.classTime || 'Not Set'}</p>
                                )}
                            </div>
                            <div style={inputGroupStyle}>
                                <label style={labelStyle}>Next Payment Due</label>
                                {isEditing ? (
                                    <input
                                        name="nextPaymentDate"
                                        type="date"
                                        value={formData.nextPaymentDate ? new Date(formData.nextPaymentDate).toISOString().split('T')[0] : ''}
                                        onChange={handleChange}
                                    />
                                ) : (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <CreditCard size={14} color="var(--text-muted)" />
                                        <p>{student.nextPaymentDate ? new Date(student.nextPaymentDate).toLocaleDateString() : 'No date set'}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Notes Section */}
                    <div className="glass-card" style={{ padding: '2rem' }}>
                        <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <FileText size={20} color="var(--accent)" /> Administrative Notes
                        </h3>
                        {isEditing ? (
                            <textarea
                                name="notes"
                                value={formData.notes}
                                onChange={handleChange}
                                rows="4"
                                style={{
                                    width: '100%',
                                    background: 'var(--glass)',
                                    border: '1px solid var(--glass-border)',
                                    borderRadius: '0.5rem',
                                    padding: '1rem',
                                    color: 'white',
                                    outline: 'none',
                                    fontFamily: 'inherit'
                                }}
                            />
                        ) : (
                            <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
                                {student.notes || 'No notes available for this student.'}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const infoRowStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    color: 'var(--text-muted)',
    fontSize: '0.9375rem'
};

const inputGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
};

const labelStyle = {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    fontWeight: 600
};

export default StudentProfile;
