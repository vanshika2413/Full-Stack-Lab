function StudentCard({ student }) {
  return (
    <div className="student-card">
      <img
        src={`https://ui-avatars.com/api/?name=${student.name}&background=29408d&color=fff&size=128`}
        alt={student.name}
        className="student-image"
      />

      <h2>{student.name}</h2>

      <p>
        <strong>Age:</strong> {student.age}
      </p>

      <p>
        <strong>Course:</strong> {student.course}
      </p>

      <p>
        <strong>Grade:</strong>
        <span className="grade"> {student.grade}</span>
      </p>
    </div>
  );
}

export default StudentCard;