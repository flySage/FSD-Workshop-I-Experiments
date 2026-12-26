import { useCallback, useEffect, useState } from "react";
import { addStudent, deleteStudent, getStudents } from "./studentService.js";

const initialForm = { rollNo: "", name: "", age: "", branch: "" };

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadStudents = useCallback(async () => {
    setLoading(true);
    try {
      setStudents(await getStudents());
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadStudents(); }, [loadStudents]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      await addStudent({ ...form, age: Number(form.age) });
      setForm(initialForm);
      setMessage("Student added successfully.");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    setError("");
    setMessage("");
    try {
      await deleteStudent(id);
      setMessage("Student deleted successfully.");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="page-shell">
      <header className="hero">
        <p className="eyebrow">FSD WORKSHOP-I · 25VA351</p>
        <h1>Student Management System</h1>
        <p>Manage student records through a React interface and an Express + MongoDB API.</p>
      </header>

      <section className="panel">
        <h2>Add a student</h2>
        <form className="student-form" onSubmit={handleSubmit}>
          <label>Roll number<input name="rollNo" value={form.rollNo} onChange={handleChange} placeholder="CSE301" required /></label>
          <label>Name<input name="name" value={form.name} onChange={handleChange} placeholder="Aditi Sharma" minLength="2" required /></label>
          <label>Age<input name="age" type="number" min="1" max="120" value={form.age} onChange={handleChange} placeholder="20" required /></label>
          <label>Branch<input name="branch" value={form.branch} onChange={handleChange} placeholder="CSE" required /></label>
          <button type="submit" disabled={saving}>{saving ? "Adding…" : "Add Student"}</button>
        </form>
        {message && <p className="success" role="status">{message}</p>}
        {error && <p className="error" role="alert">{error}</p>}
      </section>

      <section className="panel">
        <div className="section-heading"><h2>Students</h2><button className="secondary" onClick={loadStudents} disabled={loading}>Refresh</button></div>
        {loading ? <p>Loading students…</p> : students.length === 0 ? <p>No students found. Add the first record above.</p> : (
          <div className="table-wrap"><table>
            <thead><tr><th>Roll No.</th><th>Name</th><th>Age</th><th>Branch</th><th>Action</th></tr></thead>
            <tbody>{students.map((student) => (
              <tr key={student._id}>
                <td>{student.rollNo}</td><td>{student.name}</td><td>{student.age}</td><td>{student.branch}</td>
                <td><button className="danger" onClick={() => handleDelete(student._id)}>Delete</button></td>
              </tr>
            ))}</tbody>
          </table></div>
        )}
      </section>
      <footer>React · Express.js · MongoDB</footer>
    </main>
  );
}
