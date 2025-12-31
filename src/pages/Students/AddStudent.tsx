import { useState } from "react";
import { api } from "../../api/StudentApi";
import { useNavigate } from "react-router-dom";

const AddStudent = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

 const handleSubmit = async () => {
  await api.post("/users", { name, email });
  alert("Student added successfully");
  navigate("/students"); 
};

  return (
    <div className="p-6 bg-black text-white h-screen">
      <h2 className="text-xl text-white font-bold mb-4">Add Student</h2>

      <input
        placeholder="Name"
        className="border p-2 w-full mb-3"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Email"
        className="border p-2 w-full mb-3"
        onChange={(e) => setEmail(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="bg-red-600 text-white px-4 py-2 rounded"
      >
        Save
      </button>
    </div>
  );
};

export default AddStudent;
