import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [form, setForm] = useState({});

  const submit = async (e) => {
    e.preventDefault();
    await axios.post("https://student-auth-39ey.onrender.com/api/register", form);
    alert("Registered");
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})}/>
      <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})}/>
      <input placeholder="Password" type="password" onChange={e => setForm({...form, password: e.target.value})}/>
      <input placeholder="Course" onChange={e => setForm({...form, course: e.target.value})}/>
      <button>Register</button>
    </form>
  );
}