import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./style.css";

export default function Login() {
  const [data, setData] = useState({});
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://student-auth-39ey.onrender.com/api/login", data);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response.data.msg);
    }
  };

  return (
    <div className="box">
      <h2>Login</h2>
      <form onSubmit={login}>
        <input placeholder="Email" onChange={e => setData({...data, email: e.target.value})}/>
        <input type="password" placeholder="Password" onChange={e => setData({...data, password: e.target.value})}/>
        <button>Login</button>
      </form>
    </div>
  );
}