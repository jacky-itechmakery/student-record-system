import React, { useState, useEffect } from 'react';
import { Check, X, Loader2, ChevronLeft, ChevronRight, Save, Calendar } from 'lucide-react';
import { getStudents, getAttendance, updateAttendance } from '../services/api';

const AttendanceManager = () => {
    const [students, setStudents] = useState([]);
    const [attendance, setAttendance] = useState({}); // studentId -> status
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchData();
    }, [selectedDate]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [studentsRes, attendanceRes] = await Promise.all([
                getStudents(),
                getAttendance(selectedDate)
            ]);

            setStudents(studentsRes.data.filter(s => s.status === 'Active'));

            const attendanceMap = {};
            studentsRes.data.forEach(s => {
                const record = attendanceRes.data.find(a => a.studentId === s._id);
                attendanceMap[s._id] = record ? record.status : 'Present';
            });
            setAttendance(attendanceMap);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleToggle = (studentId) => {
        setAttendance(prev => ({
            ...prev,
            [studentId]: prev[studentId] === 'Present' ? 'Absent' : 'Present'
        }));
    };

    const handleSave = async () => {
        try {
            setSaving(true);
            const records = Object.entries(attendance)
                .filter(([studentId]) => students.some(s => s._id === studentId))
                .map(([studentId, status]) => ({
                    studentId,
                    status
                }));
            await updateAttendance({ date: selectedDate, records });
            alert('Attendance saved successfully!');
        } catch (err) {
            alert('Failed to save attendance');
        } finally {
            setSaving(false);
        }
    };

    const navigateDate = (days) => {
        const date = new Date(selectedDate);
        date.setDate(date.getDate() + days);
        setSelectedDate(date.toISOString().split('T')[0]);
    };

    return (
        <div style={{ animation: 'fadeIn 0.3s ease' }}>
            <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ display: 'flex', background: 'rgba(255, 255, 255, 0.05)', padding: '0.25rem', borderRadius: '0.75rem', border: '1px solid var(--glass-border)' }}>
                        <button className="btn btn-ghost p-2" onClick={() => navigateDate(-1)} title="Previous Day">
                            <ChevronLeft size={20} />
                        </button>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0 1rem' }}>
                            <Calendar size={18} color="var(--primary)" />
                            <input
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    color: 'white',
                                    outline: 'none',
                                    fontFamily: 'inherit',
                                    fontSize: '0.9375rem',
                                    fontWeight: 600
                                }}
                            />
                        </div>
                        <button className="btn btn-ghost p-2" onClick={() => navigateDate(1)} title="Next Day">
                            <ChevronRight size={20} />
                        </button>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-ghost" style={{ padding: '0.5rem 0.75rem', fontSize: '0.75rem' }} onClick={() => navigateDate(-7)}>-1 Week</button>
                        <button className="btn btn-ghost" style={{ padding: '0.5rem 0.75rem', fontSize: '0.75rem' }} onClick={() => navigateDate(7)}>+1 Week</button>
                    </div>
                </div>

                <button className="btn btn-primary" onClick={handleSave} disabled={saving} style={{ boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)' }}>
                    {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                    Save Attendance
                </button>
            </div>

            <div className="glass-card" style={{ overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: 'rgba(255, 255, 255, 0.03)', textAlign: 'left', borderBottom: '1px solid var(--glass-border)' }}>
                            <th style={{ padding: '1.25rem', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Student</th>
                            <th style={{ padding: '1.25rem', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Roll Number</th>
                            <th style={{ padding: '1.25rem', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Schedule</th>
                            <th style={{ padding: '1.25rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="4" style={{ padding: '4rem', textAlign: 'center' }}>
                                    <Loader2 size={40} className="animate-spin" style={{ margin: '0 auto', color: 'var(--primary)' }} />
                                    <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>Loading students...</p>
                                </td>
                            </tr>
                        ) : students.length === 0 ? (
                            <tr>
                                <td colSpan="4" style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                                    No active students found for records.
                                </td>
                            </tr>
                        ) : (
                            students.map(student => (
                                <tr key={student._id} className="table-row-hover" style={{ borderBottom: '1px solid var(--glass-border)', transition: 'background 0.2s' }}>
                                    <td style={{ padding: '1rem 1.25rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.875rem', fontWeight: 'bold' }}>
                                                {student.name.charAt(0)}
                                            </div>
                                            <div style={{ fontWeight: 600 }}>{student.name}</div>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>{student.rollNumber}</td>
                                    <td style={{ padding: '1rem 1.25rem' }}>
                                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                                            <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{student.classDay}</span>
                                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{student.classTime || 'Not set'}</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1rem 1.25rem', textAlign: 'center' }}>
                                        <div
                                            onClick={() => handleToggle(student._id)}
                                            style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '0.5rem',
                                                padding: '0.5rem 1rem',
                                                borderRadius: '2rem',
                                                cursor: 'pointer',
                                                userSelect: 'none',
                                                transition: 'all 0.2s',
                                                background: attendance[student._id] === 'Present' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(244, 63, 94, 0.1)',
                                                color: attendance[student._id] === 'Present' ? '#10b981' : '#f43f5e',
                                                border: `1px solid ${attendance[student._id] === 'Present' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(244, 63, 94, 0.2)'}`,
                                                minWidth: '110px',
                                                justifyContent: 'center'
                                            }}
                                        >
                                            {attendance[student._id] === 'Present' ? <Check size={16} /> : <X size={16} />}
                                            <span style={{ fontWeight: 600, fontSize: '0.8125rem' }}>
                                                {attendance[student._id] === 'Present' ? 'Present' : 'Absent'}
                                            </span>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
            <style>{`
        .table-row-hover:hover {
          background: rgba(255, 255, 255, 0.02);
        }
      `}</style>
        </div>
    );
};

export default AttendanceManager;
