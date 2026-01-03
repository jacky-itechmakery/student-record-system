import React from 'react';
import { Edit2, Trash2, User, Mail, Hash, BookOpen, Eye } from 'lucide-react';

const StudentList = ({ students, onEdit, onDelete, onViewProfile }) => {
    return (
        <div className="glass-card" style={{ overflow: 'hidden' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.25rem' }}>Student Records</h2>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Total: {students.length}</span>
            </div>
            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: 'var(--glass)', color: 'var(--text-muted)', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            <th style={{ padding: '1rem 1.5rem' }}>Student</th>
                            <th style={{ padding: '1rem 1.5rem' }}>Roll Number</th>
                            <th style={{ padding: '1rem 1.5rem' }}>Grade</th>
                            <th style={{ padding: '1rem 1.5rem' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map((student) => (
                            <tr key={student._id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.2s' }} className="table-row">
                                <td style={{ padding: '1rem 1.5rem' }}>
                                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        <span style={{ fontWeight: 500 }}>{student.name}</span>
                                        <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>{student.email}</span>
                                    </div>
                                </td>
                                <td style={{ padding: '1rem 1.5rem' }}>
                                    <span style={{ background: 'var(--glass)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.875rem' }}>{student.rollNumber}</span>
                                </td>
                                <td style={{ padding: '1rem 1.5rem' }}>
                                    <span style={{
                                        color: student.grade.startsWith('A') ? '#10b981' : '#f59e0b',
                                        fontWeight: 600
                                    }}>{student.grade}</span>
                                </td>
                                <td style={{ padding: '1rem 1.5rem' }}>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button onClick={() => onViewProfile(student)} className="btn btn-ghost" style={{ padding: '0.4rem' }}>
                                            <Eye size={18} />
                                        </button>
                                        <button onClick={() => onEdit(student)} className="btn btn-ghost" style={{ padding: '0.4rem' }}>
                                            <Edit2 size={18} />
                                        </button>
                                        <button onClick={() => onDelete(student._id)} className="btn btn-ghost" style={{ padding: '0.4rem', color: 'var(--accent)' }}>
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div >
    );
};

export default StudentList;
