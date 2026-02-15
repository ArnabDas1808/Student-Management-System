import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSubjectsAPI, uploadMarksAPI } from "../api/marksApi";

const MarksUpload = () => {
  const navigate = useNavigate();

  const [roll, setRoll] = useState("");
  const [branch, setBranch] = useState("");
  const [semester, setSemester] = useState("");
  const [subjects, setSubjects] = useState([]);
  const [marks, setMarks] = useState({});

  // 🔹 Load subjects button
  const loadSubjects = async () => {
    if (!roll || !branch || !semester) {
      alert("Please fill Roll, Branch and Semester");
      return;
    }

    try {
      const res = await getSubjectsAPI(branch, semester);
      setSubjects(res.data);
    } catch {
      alert("Failed to load subjects");
    }
  };

  // 🔹 Upload Marks button (THIS IS WHAT YOU ASKED)
  const uploadMarks = async () => {
    try {
      await uploadMarksAPI(roll, branch, semester, marks);
      alert("Marks uploaded successfully");
      navigate("/");
    } catch {
      alert("Marks upload failed");
    }
  };

  return (
    <div className="form-container">
      <h2>Marks Upload</h2>

      <input
        placeholder="Roll Number"
        value={roll}
        onChange={e => setRoll(e.target.value)}
      />

      <select value={branch} onChange={e => setBranch(e.target.value)}>
        <option value="">Select Branch</option>
        <option value="001">CSE</option>
        <option value="002">IT</option>
        <option value="003">ECE</option>
      </select>

      <select value={semester} onChange={e => setSemester(e.target.value)}>
        <option value="">Select Semester</option>
        {[1,2,3,4,5,6,7,8].map(s => (
          <option key={s} value={s}>Semester {s}</option>
        ))}
      </select>

      <button onClick={loadSubjects}>
        Load Subjects
      </button>

      {subjects.map(sub => (
        <input
          key={sub}
          placeholder={`${sub} Marks`}
          onChange={e =>
            setMarks({ ...marks, [sub]: Number(e.target.value) })
          }
        />
      ))}

      {subjects.length > 0 && (
        <button onClick={uploadMarks}>
          Upload Marks
        </button>
      )}
    </div>
  );
};

export default MarksUpload;
