import { useEffect, useState } from "react";

const API = "http://localhost:5000/students";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    rollNo: "",
    name: "",
    age: "",
    branch: ""
  });

  const loadStudents = async () => {
    const response = await fetch(API);
    const data = await response.json();
    setStudents(data);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const addStudent = async (e) => {
    e.preventDefault();

    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, age: Number(form.age) })
    });

    setForm({ rollNo: "", name: "", age: "", branch: "" });
    loadStudents();
  };

  const deleteStudent = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    loadStudents();
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>Student Management System</h1>

      <form onSubmit={addStudent}>
        <input placeholder="Roll No" value={form.rollNo}
          onChange={e => setForm({ ...form, rollNo: e.target.value })} required />

        <input placeholder="Name" value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })} required />

        <input placeholder="Age" type="number" value={form.age}
          onChange={e => setForm({ ...form, age: e.target.value })} required />

        <input placeholder="Branch" value={form.branch}
          onChange={e => setForm({ ...form, branch: e.target.value })} required />

        <button type="submit">Add Student</button>
      </form>

      <h2>Student List</h2>

      {students.map(student => (
        <div key={student._id}>
          {student.rollNo} - {student.name} - {student.age} - {student.branch}
          <button onClick={() => deleteStudent(student._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;