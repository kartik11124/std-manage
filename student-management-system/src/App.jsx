import { useEffect, useMemo, useState } from 'react';
import './App.css';

const STORAGE_KEY = 'student-management-records';

const starterStudents = [
  {
    id: 's-1001',
    name: 'Aarav Sharma',
    email: 'aarav@example.com',
    course: 'React Development',
    status: 'Active',
    joinDate: '2026-06-10',
  },
  {
    id: 's-1002',
    name: 'Diya Patel',
    email: 'diya@example.com',
    course: 'JavaScript Fundamentals',
    status: 'Active',
    joinDate: '2026-06-18',
  },
  {
    id: 's-1003',
    name: 'Kabir Singh',
    email: 'kabir@example.com',
    course: 'HTML & CSS',
    status: 'Inactive',
    joinDate: '2026-05-20',
  },
];

const emptyForm = {
  name: '',
  email: '',
  course: '',
  status: 'Active',
  joinDate: new Date().toISOString().slice(0, 10),
};

function readStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : starterStudents;
  } catch {
    return starterStudents;
  }
}

function App() {
  const [students, setStudents] = useState(readStudents);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [error, setError] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  const activeCount = students.filter((student) => student.status === 'Active').length;
  const inactiveCount = students.length - activeCount;

  const visibleStudents = useMemo(() => {
    const term = search.trim().toLowerCase();
    return students.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(term) ||
        student.email.toLowerCase().includes(term);
      const matchesStatus =
        statusFilter === 'All' || student.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [students, search, statusFilter]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setError('');
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();

    if (!name || !email || !form.course || !form.joinDate) {
      setError('Please complete all required fields.');
      return;
    }

    const emailIsUsed = students.some(
      (student) =>
        student.email.toLowerCase() === email && student.id !== editingId
    );

    if (emailIsUsed) {
      setError('A student with this email already exists.');
      return;
    }

    const studentData = {
      ...form,
      name,
      email,
      course: form.course.trim(),
    };

    if (editingId) {
      setStudents((current) =>
        current.map((student) =>
          student.id === editingId ? { ...student, ...studentData } : student
        )
      );
    } else {
      setStudents((current) => [
        { id: crypto.randomUUID(), ...studentData },
        ...current,
      ]);
    }

    resetForm();
  }

  function startEdit(student) {
    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
      status: student.status,
      joinDate: student.joinDate,
    });
    setEditingId(student.id);
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function deleteStudent(student) {
    const confirmed = window.confirm(
      `Delete ${student.name}'s record? This cannot be undone.`
    );
    if (!confirmed) return;

    setStudents((current) =>
      current.filter((item) => item.id !== student.id)
    );
    if (editingId === student.id) resetForm();
  }

  return (
    <main className="app-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">ADMINISTRATION</p>
          <h1>Student Management</h1>
          <p className="subtitle">Manage student records in one place.</p>
        </div>
        <span className="header-tag">React Project</span>
      </header>

      <section className="stats-grid" aria-label="Student summary">
        <article className="stat-card stat-total">
          <span className="stat-label">Total students</span>
          <strong>{students.length}</strong>
          <span className="stat-note">All records</span>
        </article>
        <article className="stat-card stat-active">
          <span className="stat-label">Active students</span>
          <strong>{activeCount}</strong>
          <span className="stat-note">Currently active</span>
        </article>
        <article className="stat-card stat-inactive">
          <span className="stat-label">Inactive students</span>
          <strong>{inactiveCount}</strong>
          <span className="stat-note">Not currently active</span>
        </article>
      </section>

      <section className="panel form-panel">
        <div className="section-heading">
          <div>
            <h2>{editingId ? 'Edit student' : 'Add a student'}</h2>
            <p>Fields marked with * are required.</p>
          </div>
          {editingId && (
            <button className="button button-secondary" type="button" onClick={resetForm}>
              Cancel edit
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <label>
              Full name *
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Riya Mehta"
                autoComplete="name"
                required
              />
            </label>

            <label>
              Email address *
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="name@example.com"
                autoComplete="email"
                required
              />
            </label>

            <label>
              Course *
              <input
                name="course"
                value={form.course}
                onChange={handleChange}
                placeholder="e.g. React Development"
                required
              />
            </label>

            <label>
              Join date *
              <input
                name="joinDate"
                type="date"
                value={form.joinDate}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Status
              <select name="status" value={form.status} onChange={handleChange}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </label>
          </div>

          {error && <p className="error-message" role="alert">{error}</p>}

          <div className="form-actions">
            <button className="button button-primary" type="submit">
              {editingId ? 'Save changes' : 'Add student'}
            </button>
            <button className="button button-secondary" type="button" onClick={resetForm}>
              Clear form
            </button>
          </div>
        </form>
      </section>

      <section className="panel list-panel">
        <div className="section-heading list-heading">
          <div>
            <h2>Student records</h2>
            <p>{visibleStudents.length} record(s) shown</p>
          </div>
          <div className="filters">
            <label className="search-label">
              <span>Search</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Name or email"
                aria-label="Search by student name or email"
              />
            </label>
            <label>
              <span>Status</span>
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
              >
                <option value="All">All statuses</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </label>
          </div>
        </div>

        {visibleStudents.length === 0 ? (
          <div className="empty-state">
            <h3>No students found</h3>
            <p>Try another search term or change the status filter.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Course</th>
                  <th>Join date</th>
                  <th>Status</th>
                  <th className="actions-heading">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleStudents.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <strong>{student.name}</strong>
                      <span className="email-text">{student.email}</span>
                    </td>
                    <td>{student.course}</td>
                    <td>{student.joinDate}</td>
                    <td>
                      <span className={`status-pill ${student.status.toLowerCase()}`}>
                        {student.status}
                      </span>
                    </td>
                    <td>
                      <div className="row-actions">
                        <button
                          className="text-button"
                          type="button"
                          onClick={() => startEdit(student)}
                          aria-label={`Edit ${student.name}`}
                        >
                          Edit
                        </button>
                        <button
                          className="text-button danger"
                          type="button"
                          onClick={() => deleteStudent(student)}
                          aria-label={`Delete ${student.name}`}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <footer className="page-footer">
        Student Management System · Learning project built with React
      </footer>
    </main>
  );
}

export default App;
