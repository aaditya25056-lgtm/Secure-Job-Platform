import { useState } from "react";
import PasswordInput from "../components/PasswordInput";

export default function Register() {
  const [form, setForm] = useState({ name:"", email:"", password:"" });

  return (
    <div className="hero" style={{ justifyContent: "center" }}>
      <div className="card">
        <h2>Create an Account</h2>
        <input className="input" placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})} />
        <input className="input" placeholder="Email" onChange={e=>setForm({...form,email:e.target.value})} />
        <PasswordInput value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
        <button className="btn-primary" style={{ width: "100%", marginTop: "20px" }}>
          SIGN UP
        </button>
      </div>
    </div>
  );
}