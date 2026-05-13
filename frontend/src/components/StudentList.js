import React, { useEffect, useState } from 'react';
import axios from 'axios';

function StudentList() {

  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {

    try {

      const response = await axios.get(
        'http://127.0.0.1:8005/api/students/'
      );

      console.log(response.data);

      setStudents(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchStudents();

  }, []);

  return (
    <div>

      <h2>Student List</h2>

      {
        students.length === 0 ? (
          <p>No Students Found</p>
        ) : (
          students.map((student) => (

            <div key={student.id}>

              <p>
                {student.name} | {student.email} | {student.course}
              </p>

              <hr />

            </div>
          ))
        )
      }

    </div>
  );
}

export default StudentList;