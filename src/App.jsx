
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import StudentView from "./features/students/StudentView";
import StudentDetails from "./features/students/StudentDetails";
import StudentForm from "./features/students/StudentForm";
import ClassView from "./features/students/ClassView";
import SchoolView from "./features/students/SchoolView";
import Home from "./Home";

export default function App() {
  return (
    <div className="container py-2">
      <Router>
        <div className="container nav align-items-center justify-content-between">
          <Link to="/" className="navbar-brand p-0 m-0 fs-3 fw-bold">School Management System</Link>
        <ul className="navbar nav">
          <li className="nav-item"><Link to="/students" className="nav-link">Students</Link></li>
          <li className="nav-item"><Link to="/classes" className="nav-link">Classes</Link></li>
          <li className="nav-item"><Link to="/school" className="nav-link">School</Link></li>
        </ul>
        </div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/students" element={<StudentView />}/>
          <Route path="/students/:studentId" element={<StudentDetails />} />
          <Route path="/students/add-student" element={<StudentForm />} />
          <Route path="/school" element={<SchoolView />}/>
          <Route path="/classes" element={<ClassView />} />
        </Routes>
      </Router>
    </div>
  );
}