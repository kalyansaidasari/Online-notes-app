import { useState } from "react";
import axios from 'axios';
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false); // 👁️ toggle

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:1234/api/user/login", form);
      localStorage.setItem("email", res.data.email);
      navigate("/homepage");
    } catch (err) {
      alert("Login failed. Please check your email and password.");
    }
  };

  return (
    <>
      <style>{`
        body {
          margin:0; height:100vh;
          background: linear-gradient(-45deg, #00bcd4, #8bc34a, #ffeb3b, #ff5722);
          background-size: 400% 400%;
          animation: gradientShift 15s ease infinite;
          display:flex; align-items:center; justify-content:center;
          font-family: Arial, sans-serif;
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .card {
          background: rgba(255,255,255,0.9);
          padding: 40px; border-radius: 8px;
          box-shadow: 0 0 16px rgba(0,123,255,0.7);
          width: 360px; animation: fadeIn 0.8s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .card h1 {
          color: #0a74da; text-align:center; margin-bottom:24px;
        }
        .card label {
          display:block; margin-top:16px; color:#333; font-weight:bold;
        }
        .card input {
          width:100%; padding:10px; margin-top:8px;
          border:1px solid #ccc; border-radius:4px;
          transition:border-color .3s;
        }
        .card input:focus {
          border-color:#0a74da; outline:none;
        }
        .password-wrapper {
          position: relative;
        }
        .eye-icon {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          cursor: pointer;
          font-size: 16px;
          user-select: none;
        }
        .card button {
          width:100%; padding:12px; margin-top:24px;
          background:#0a74da; color:#fff; border:none; border-radius:4px;
          font-size:16px; cursor:pointer;
          transition: background .3s, transform .2s;
        }
        .card button:hover {
          background:#095bb5; transform: translateY(-2px);
        }
      `}</style>

      <form className="card" onSubmit={submit}>
        <h1>Login</h1>

        <label>Email:</label>
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          onChange={change}
          required
        />

        <label>Password:</label>
        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Enter password"
            onChange={change}
            required
          />
          <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "👁️" : "👁️‍🗨️"}
          </span>
        </div>

        <button type="submit">Login</button>
      </form>
    </>
  );
}

export default Login;
