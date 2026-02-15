import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import StudentRegistration from "./pages/StudentRegistration";
import UpdateStudent from "./pages/UpdateStudent";
import MarksUpload from "./pages/MarksUpload";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/register" element={<StudentRegistration />} />
        <Route path="/update" element={<UpdateStudent />} />
        <Route path="/marks-upload" element={<MarksUpload />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
