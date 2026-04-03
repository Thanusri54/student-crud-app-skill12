import React, { useEffect, useState } from "react";
import axios from "axios";
import AddStudent from "./AddStudent";
import StudentList from "./StudentList";

function App() {

  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:8080/students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div>
      <h2>Student Management System</h2>

      <AddStudent 
        fetchStudents={fetchStudents}
        selectedStudent={selectedStudent}
        setSelectedStudent={setSelectedStudent}
      />

      <StudentList 
        students={students}
        fetchStudents={fetchStudents}
        setSelectedStudent={setSelectedStudent}
      />
    </div>
  );
}

export default App;