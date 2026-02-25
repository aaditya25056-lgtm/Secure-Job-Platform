import { useState } from "react";
import PasswordInput from "../components/PasswordInput";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="hero" style={{ justifyContent: "center" }}>
      <div className="card">
        <h2>Login</h2>
        <input className="input" placeholder="Email" onChange={e=>setEmail(e.target.value)} />
        <PasswordInput value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn-primary" style={{ width: "100%", marginTop: "20px" }}>
          LOGIN
        </button>
      </div>
    </div>
  );
}