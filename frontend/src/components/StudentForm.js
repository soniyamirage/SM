import React, { useState } from 'react';
import axios from 'axios';

function StudentForm() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    course: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(
        'http://127.0.0.1:8005/api/students/add/',
        formData
      );

      console.log(response.data);

      alert("Student Added");

    } catch (error) {

      console.log(error);

      alert("Error");
    }
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        name="name"
        placeholder="Name"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="course"
        placeholder="Course"
        onChange={handleChange}
      />

      <br /><br />

      <button type="submit">
        Add Student
      </button>

    </form>
  );
}

export default StudentForm;