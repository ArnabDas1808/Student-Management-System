import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchStudentByRoll, updateStudent } from "../api/studentApi";
import "../styles/updateStudent.css";

const branches = [
  { name: "CSE", code: "001" },
  { name: "IT", code: "002" },
  { name: "ECE", code: "003" }
];

const UpdateStudent = () => {
  const navigate = useNavigate();

  const [rollSearch, setRollSearch] = useState("");
  const [student, setStudent] = useState(null);
  const [preview, setPreview] = useState(false);

  const handleSearch = async () => {
    try {
      const res = await fetchStudentByRoll(rollSearch);
      setStudent(res.data);
    } catch {
      alert("Student not found");
    }
  };

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(student.email)) return false;
    if (student.contactNumber.length !== 10) return false;
    return true;
  };

  const handleSubmit = () => {
    if (!validate()) {
      alert("Invalid email or phone number");
      return;
    }
    setPreview(true);
  };

  const confirmUpdate = async () => {
    try {
      await updateStudent({
        rollNumber: student.rollNumber,
        email: student.email,
        contactNumber: student.contactNumber,
        branch: student.branch
      });
      alert("Student updated successfully");
      navigate("/");
    } catch {
      alert("Update failed");
    }
  };

  return (
    <div className="update-container">
      <h2>Update Student Details</h2>

      {!student && (
        <div className="search-box">
          <input
            placeholder="Enter Roll Number"
            value={rollSearch}
            onChange={(e) => setRollSearch(e.target.value)}
          />
          <button onClick={handleSearch}>Search</button>
          <button className="secondary" onClick={() => navigate("/")}>
            Back
          </button>
        </div>
      )}

      {student && !preview && (
        <>
          <input value={student.studentName} disabled />
          <input value={student.rollNumber} disabled />
          <input value={student.admissionYear} disabled />

          <select
            name="branch"
            value={student.branch}
            onChange={handleChange}
          >
            {branches.map(b => (
              <option key={b.code} value={b.code}>
                {b.name}
              </option>
            ))}
          </select>

          <input
            name="email"
            value={student.email}
            onChange={handleChange}
          />

          <input
            name="contactNumber"
            value={student.contactNumber}
            onChange={handleChange}
          />

          <div className="btn-group">
            <button onClick={handleSubmit}>Submit</button>
            <button className="secondary" onClick={() => setStudent(null)}>
              Cancel
            </button>
          </div>
        </>
      )}

      {preview && (
        <div className="preview-box">
          <h3>Preview Update</h3>

          <p><strong>Name:</strong> {student.studentName}</p>
          <p><strong>Roll:</strong> {student.rollNumber}</p>
          <p><strong>Branch:</strong> {student.branch}</p>
          <p><strong>Email:</strong> {student.email}</p>
          <p><strong>Contact:</strong> {student.contactNumber}</p>

          <div className="btn-group">
            <button onClick={confirmUpdate}>OK</button>
            <button className="secondary" onClick={() => setPreview(false)}>
              NO
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UpdateStudent;
