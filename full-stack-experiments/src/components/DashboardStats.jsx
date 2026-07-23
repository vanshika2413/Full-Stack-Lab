function DashboardStats() {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        marginBottom: "20px",
        flexWrap: "wrap",
      }}
    >
      <div className="student-card">
        <h3>Total Students</h3>
        <h1>3</h1>
      </div>

      <div className="student-card">
        <h3>Courses</h3>
        <h1>3</h1>
      </div>

      <div className="student-card">
        <h3>Average Grade</h3>
        <h1>A</h1>
      </div>
    </div>
  );
}

export default DashboardStats;