import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../../api/StudentApi";

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    api.get(`/users/${id}`).then((res) => {
      setName(res.data.name);
      setEmail(res.data.email);
    });
  }, [id]);

  const updateStudent = async () => {
    await api.put(`/users/${id}`, { name, email });
    alert("Student updated");
    navigate("/");
  };

  return (
    <div className="p-6 bg-black text-white h-screen">
      <h2 className="text-xl font-bold mb-4">Edit Student</h2>

      <input
        value={name}
        className="border p-2 w-full mb-3"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        value={email}
        className="border p-2 w-full mb-3"
        onChange={(e) => setEmail(e.target.value)}
      />

      <button
        onClick={updateStudent}
        className="bg-red-600 text-white px-4 py-2 rounded"
      >
        Update
      </button>
    </div>
  );
};

export default EditStudent;
