import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./style.css";

export default function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const updateCourse = async () => {
    const course = prompt("Enter new course");

    await axios.put(
      "https://student-auth-39ey.onrender.com/api/update-course",
      { course },
      {
        headers: { Authorization: localStorage.getItem("token") }
      }
    );

    alert("Course Updated");
  };

  const updatePassword = async () => {
    const oldPassword = prompt("Old Password");
    const newPassword = prompt("New Password");

    await axios.put(
      "https://student-auth-39ey.onrender.com/api/update-password",
      { oldPassword, newPassword },
      {
        headers: { Authorization: localStorage.getItem("token") }
      }
    );

    alert("Password Updated");
  };

  return (
    <div className="box">
      <h2>Dashboard</h2>
      <button onClick={updateCourse}>Update Course</button>
      <button onClick={updatePassword}>Update Password</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
}