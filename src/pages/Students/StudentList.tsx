import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../api/StudentApi";
import type { Student } from "../../Type/Student";

const StudentList = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [message, setMessage] = useState("");

  const fetchStudents = async () => {
    const res = await api.get("/users");
    setStudents(res.data);
  };

  const deleteStudent = async (id: number) => {
    await api.delete(`/users/${id}`);
    setStudents(students.filter((s) => s.id !== id));
    setMessage("Student deleted successfully");
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="p-6 bg-black text-white h-screen">
      <h1 className="text-2xl font-bold mb-4">Student Management</h1>

      <Link
        to="/students/add"
        className="bg-red-600 text-white px-4 py-2 rounded"
      >
        Add Student
      </Link>

      {message && <p className="mt-4 text-green-600">{message}</p>}

      <table className="w-full mt-6 border">
        <thead className="bg-gray-900">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id} className="border-t">
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td className="space-x-2">
                <Link
                  to={`/students/details/${s.id}`}
                  className="text-blue-600"
                >
                  View
                </Link>
                <Link to={`/students/edit/${s.id}`} className="text-green-600">
                  Edit
                </Link>
                <button
                  onClick={() => deleteStudent(s.id!)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;
