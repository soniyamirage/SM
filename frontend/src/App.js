import './App.css';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Student Management System</h1>

      <StudentForm />
      <StudentList />
    </div>
  );
}

export default App;