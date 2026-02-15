import { useNavigate } from "react-router-dom";
import "../styles/sidebar.css";
import AdminInfo from "./AdminInfo";

const Sidebar = () => {
  const navigate = useNavigate();

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Admin Panel</h2>

      <button className="sidebar-btn" onClick={() => navigate("/register")}>
        New Student Registration
      </button>

      <button className="sidebar-btn" onClick={() => navigate("/update")}>
        Update Student Data
      </button>
      <button
          className="sidebar-btn"
          onClick={() => navigate("/marks-upload")}
        >
          Marks Upload
      </button>

      <button className="sidebar-btn">Generate Marksheet</button>
      <button className="sidebar-btn">Subject Selection</button>

      <AdminInfo />
    </div>
  );
};

export default Sidebar;
