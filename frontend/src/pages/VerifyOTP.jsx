import { useState } from "react";

export default function VerifyOTP() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://127.0.0.1:8000/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp_code: otp }),
    });

    if (!res.ok) {
      alert("OTP verification failed");
      return;
    }

    alert("OTP verified successfully");
  };

  return (
    <div style={{ maxWidth: "420px", margin: "60px auto" }}>
      <h2 style={{ fontSize: "28px" }}>Verify OTP</h2>

      <form onSubmit={submit}>
        <input placeholder="Email" onChange={(e)=>setEmail(e.target.value)} style={inputStyle}/>
        <input placeholder="OTP" onChange={(e)=>setOtp(e.target.value)} style={inputStyle}/>
        <button style={primaryBtn}>Verify</button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "12px",
  fontSize: "16px",
};

const primaryBtn = {
  marginTop: "20px",
  width: "100%",
  padding: "12px",
  backgroundColor: "#0a66c2",
  color: "white",
  border: "none",
  fontSize: "16px",
};