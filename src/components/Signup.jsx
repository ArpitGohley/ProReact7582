import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    const user = { name, email, password };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Signup successful");
    navigate("/login");
  };

  return (
    <div className="page fade-in">
      <div className="form slide-up hover-float">
        <h2 style={{ textAlign: "center", marginBottom: "5px" }}>
          Create Account
        </h2>
        <p style={{ textAlign: "center", color: "#666", fontSize: "14px" }}>
          Join us and get started 🚀
        </p>

        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="👤 Full Name"
            required
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="📧 Email Address"
            required
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="🔒 Password"
            required
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            style={{
              background: "#1e90ff",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            Sign Up
          </button>
        </form>

        <p
          style={{
            marginTop: "15px",
            textAlign: "center",
            fontSize: "14px",
            color: "#555"
          }}
        >
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            style={{ color: "#1e90ff", cursor: "pointer", fontWeight: "600" }}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Signup;
