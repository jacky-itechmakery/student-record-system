import React, { useState, useEffect, useRef } from 'react';
import { Plus, GraduationCap, LayoutDashboard, Search, Loader2, FileUp, Calendar as CalendarIcon, ClipboardCheck } from 'lucide-react';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import StudentProfile from './components/StudentProfile';
import CalendarView from './components/CalendarView';
import AttendanceManager from './components/AttendanceManager';
import { getStudents, createStudent, updateStudent, deleteStudent, importStudents } from './services/api';

function App() {
  const [students, setStudents] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [viewingStudentId, setViewingStudentId] = useState(null);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'calendar'
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [importing, setImporting] = useState(false);
  const fileInputRef = useRef(null);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await getStudents();
      setStudents(res.data);
    } catch (err) {
      console.error('Failed to fetch students', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSave = async (data) => {
    try {
      if (editingStudent) {
        await updateStudent(editingStudent._id, data);
      } else {
        await createStudent(data);
      }
      fetchStudents();
      setIsFormOpen(false);
      setEditingStudent(null);
    } catch (err) {
      alert(err.response?.data?.message || 'Something went wrong');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        await deleteStudent(id);
        fetchStudents();
      } catch (err) {
        console.error('Failed to delete', err);
      }
    }
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setIsFormOpen(true);
  };

  const handleImportClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setImporting(true);
      const res = await importStudents(file);
      alert(res.data.message);
      fetchStudents();
    } catch (err) {
      alert(err.response?.data?.message || 'Import failed');
    } finally {
      setImporting(false);
      e.target.value = ''; // Reset input
    }
  };

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      {/* Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'var(--primary)', padding: '0.75rem', borderRadius: '1rem', boxShadow: '0 0 20px rgba(99, 102, 241, 0.4)' }}>
            <GraduationCap size={32} color="white" />
          </div>
          <div>
            <h1 style={{ fontSize: '1.75rem', letterSpacing: '-0.02em' }}>Student Records</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Central Management System</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {/* View Toggler */}
          {!viewingStudentId && !isFormOpen && (
            <div className="glass-card" style={{ display: 'flex', padding: '0.25rem', gap: '0.25rem', borderRadius: '0.75rem' }}>
              <button
                className={`btn ${viewMode === 'list' ? 'btn-primary' : 'btn-ghost'}`}
                style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                onClick={() => setViewMode('list')}
              >
                <LayoutDashboard size={18} /> List
              </button>
              <button
                className={`btn ${viewMode === 'calendar' ? 'btn-primary' : 'btn-ghost'}`}
                style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                onClick={() => setViewMode('calendar')}
              >
                <CalendarIcon size={18} /> Calendar
              </button>
              <button
                className={`btn ${viewMode === 'attendance' ? 'btn-primary' : 'btn-ghost'}`}
                style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                onClick={() => setViewMode('attendance')}
              >
                <ClipboardCheck size={18} /> Attendance
              </button>
            </div>
          )}

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            style={{ display: 'none' }}
            accept=".xlsx, .xls"
          />
          <button className="btn btn-ghost" onClick={handleImportClick} disabled={importing}>
            {importing ? <Loader2 size={20} className="animate-spin" /> : <FileUp size={20} />}
            {importing ? 'Importing...' : 'Import Excel'}
          </button>
          <button className="btn btn-primary" onClick={() => { setEditingStudent(null); setIsFormOpen(true); }}>
            <Plus size={20} /> Add Student
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {viewingStudentId ? (
          <StudentProfile
            studentId={viewingStudentId}
            onBack={() => setViewingStudentId(null)}
            onUpdate={fetchStudents}
          />
        ) : isFormOpen ? (
          <div style={{ animation: 'fadeIn 0.3s ease' }}>
            <StudentForm
              student={editingStudent}
              onSave={handleSave}
              onCancel={() => { setIsFormOpen(false); setEditingStudent(null); }}
            />
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', animation: 'fadeIn 0.3s ease' }}>
            {/* Search Bar */}
            <div className="glass-card" style={{ padding: '0.75rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Search size={20} color="var(--text-muted)" />
              <input
                style={{ flex: 1, background: 'transparent', border: 'none', padding: 0 }}
                placeholder="Search students by name or roll number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {loading ? (
              <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
                <Loader2 size={40} className="animate-spin" />
              </div>
            ) : viewMode === 'list' ? (
              <StudentList
                students={filteredStudents}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onViewProfile={(s) => setViewingStudentId(s._id)}
              />
            ) : viewMode === 'calendar' ? (
              <CalendarView
                students={filteredStudents}
                onViewProfile={(s) => setViewingStudentId(s._id)}
              />
            ) : (
              <AttendanceManager />
            )}
          </div>
        )}
      </main>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default App;
