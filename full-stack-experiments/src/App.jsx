import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import StudentList from "./components/StudentList";
import Footer from "./components/Footer";
import DashboardStats from "./components/DashboardStats";

function App() {
  const students = [
    {
      id: 1,
      name: "Arshpreet Singh",
      age: 20,
      course: "Computer Science Engineering",
      grade: "A",
    },
    {
      id: 2,
      name: "Rahul Sharma",
      age: 21,
      course: "Electronics Engineering",
      grade: "B+",
    },
    {
      id: 3,
      name: "Simran Kaur",
      age: 19,
      course: "Information Technology",
      grade: "A+",
    },
  ];

  const [showStudents, setShowStudents] = useState(true);

  return (
    <div>
      <Header />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ flex: 1, padding: "20px" }}>
          <button
            onClick={() => setShowStudents(!showStudents)}
            style={{
              padding: "10px 20px",
              backgroundColor: "#29408d",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
              marginBottom: "20px",
            }}
          >
            {showStudents ? "Hide Students" : "Show Students"}
          </button>

          <DashboardStats />

          <StudentList
            students={students}
            showStudents={showStudents}
          />
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default App;