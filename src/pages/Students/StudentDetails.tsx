import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../../api/StudentApi";

const StudentDetails = () => {
  const { id } = useParams();
  const [student, setStudent] = useState<any>(null);

  useEffect(() => {
    api.get(`/users/${id}`).then((res) => setStudent(res.data));
  }, [id]);

  if (!student) return <p>Loading...</p>;

  return (
    <div className="p-6 bg-black text-white h-screen">
      <h2 className="text-xl font-bold mb-4">Student Details</h2>
      <p><b>Name:</b> {student.name}</p>
      <p><b>Email:</b> {student.email}</p>

      <Link to="/" className="text-red-600 mt-4 inline-block">
        Back
      </Link>
    </div>
  );
};

export default StudentDetails;
