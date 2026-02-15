import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/form.css";

const branches = [
  { name: "CSE", code: "001" },
  { name: "IT", code: "002" },
  { name: "ECE", code: "003" }
];

const StudentRegistration = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    branch: "",
    email: "",
    phone: "",
    year: ""
  });

  const [preview, setPreview] = useState(false);
  const [roll, setRoll] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (Object.values(form).some(v => v === "")) return false;
    if (!emailRegex.test(form.email)) return false;
    if (form.phone.length !== 10) return false;
    return true;
  };

  const generateRoll = () => {
    const collegeCode = "187";
    const branchCode = form.branch;
    const year = form.year.slice(-2);
    const sequence = "001"; // backend will generate later
    return `${collegeCode}${branchCode}${year}${sequence}`;
  };

  const handleSubmit = () => {
    if (!validate()) {
      alert("Please fill all fields correctly");
      return;
    }
    const generatedRoll = generateRoll();
    setRoll(generatedRoll);
    setPreview(true);
  };

  const confirmSubmit = () => {
    alert("Student Registered Successfully!");
    navigate("/");
  };

  return (
    <div className="form-container">
      <h2>New Student Registration</h2>

      {!preview ? (
        <>
          <input name="name" placeholder="Student Name" onChange={handleChange} />
          
          <select name="branch" onChange={handleChange}>
            <option value="">Select Branch</option>
            {branches.map(b => (
              <option key={b.code} value={b.code}>
                {b.name}
              </option>
            ))}
          </select>

          <input name="email" placeholder="Email" onChange={handleChange} />
          <input name="phone" placeholder="Contact Number" onChange={handleChange} />
          <input name="year" placeholder="Admission Year (e.g. 2023)" onChange={handleChange} />

          <div className="btn-group">
            <button onClick={handleSubmit}>Submit</button>
            <button className="secondary" onClick={() => navigate("/")}>
              Back
            </button>
          </div>
        </>
      ) : (
        <div className="preview-box">
          <h3>Preview Details</h3>
          <p><strong>Name:</strong> {form.name}</p>
          <p><strong>Branch:</strong> {form.branch}</p>
          <p><strong>Email:</strong> {form.email}</p>
          <p><strong>Phone:</strong> {form.phone}</p>
          <p><strong>Year:</strong> {form.year}</p>
          <p><strong>Roll No:</strong> {roll}</p>

          <div className="btn-group">
            <button onClick={confirmSubmit}>OK</button>
            <button className="secondary" onClick={() => setPreview(false)}>
              NO
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentRegistration;
