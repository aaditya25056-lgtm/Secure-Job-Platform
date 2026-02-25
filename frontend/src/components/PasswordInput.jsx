import { useState } from "react";

export default function PasswordInput({ value, onChange }) {
  const [show, setShow] = useState(false);

  return (
    <div style={{ position: "relative" }}>
      <input
        className="input"
        type={show ? "text" : "password"}
        placeholder="Password"
        value={value}
        onChange={onChange}
      />
      <span
        onClick={() => setShow(!show)}
        style={{
          position: "absolute",
          right: "14px",
          top: "50%",
          transform: "translateY(-50%)",
          cursor: "pointer",
          color: "#0A66C2",
        }}
      >
        {show ? "Hide" : "Show"}
      </span>
    </div>
  );
}