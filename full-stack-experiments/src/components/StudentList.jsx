import StudentCard from "./StudentCard";

function StudentList({ students, showStudents }) {
  return (
    <div style={{ padding: "20px", flex: 1 }}>
      <h2>📚 Student Records</h2>

      {showStudents ? (
        <div className="student-container">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
            />
          ))}
        </div>
      ) : (
        <h2>Student section is hidden.</h2>
      )}
    </div>
  );
}

export default StudentList;