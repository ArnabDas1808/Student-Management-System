import "../styles/dashboard.css";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <Sidebar />

      <div className="dashboard-main">
        <Header />

        <div className="dashboard-content">
          <h2>Welcome, Admin 👋</h2>
          <p>
            Use the sidebar to manage students, marks, and academic data.
          </p>

          <div className="stats-container">
            <div className="stat-card">Total Students<br /><strong>--</strong></div>
            <div className="stat-card">Total Branches<br /><strong>--</strong></div>
            <div className="stat-card">Total Teachers<br /><strong>--</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
