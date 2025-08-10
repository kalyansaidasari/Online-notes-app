import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "Admin"
  });

  const [showPassword, setShowPassword] = useState(false); // 👁️ password toggle

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      const result = await axios.post("http://localhost:1234/api/user/register", form);
      alert(result.data);
      nav("/log");
    } catch (err) {
      console.error(err);
      alert(err.response?.data || "Registration failed");
    }
  };

  return (
    <>
      <style>{`
        body {
          margin: 0;
          height: 100vh;
          background: linear-gradient(-45deg, #2193b0, #6dd5ed, #cc2b5e, #753a88);
          background-size: 400% 400%;
          animation: GradientBG 15s ease infinite;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: Arial, sans-serif;
        }

        @keyframes GradientBG {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        form {
          background: rgba(255, 255, 255, 0.9);
          padding: 30px 40px;
          border-radius: 12px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.2);
          width: 380px;
          animation: FadeIn 1s ease-out;
        }

        input, select {
          width: 100%;
          padding: 10px 12px;
          margin: 8px 0 16px;
          border: 1px solid #ccc;
          border-radius: 6px;
          font-size: 14px;
          transition: border-color 0.3s, box-shadow 0.3s;
        }
        input:focus, select:focus {
          border-color: #2193b0;
          box-shadow: 0 0 4px rgba(33,147,176,0.5);
          outline: none;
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

        button {
          width: 100%;
          padding: 12px;
          background: #2193b0;
          color: white;
          border: none;
          border-radius: 6px;
          font-size: 16px;
          cursor: pointer;
          transition: background 0.3s, transform 0.2s;
        }
        button:hover {
          background: #6dd5ed;
          transform: translateY(-2px);
        }
        button:active {
          transform: translateY(0);
        }

        h1 {
          text-align: center;
          margin-bottom: 20px;
          color: #333;
        }
        label {
          font-weight: bold;
          color: #555;
        }

        .login-link {
          display: block;
          text-align: center;
          margin-top: 16px;
          font-size: 14px;
          color: #2193b0;
          text-decoration: none;
        }
        .login-link:hover {
          text-decoration: underline;
        }

        @keyframes FadeIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <form onSubmit={submit}>
        <h1>Registration</h1>

        <label>Username:</label><br />
        <input onChange={change} name="username" placeholder="Create username" type="text" required /><br />

        <label>Email:</label><br />
        <input onChange={change} name="email" placeholder="Enter email" type="email" required /><br />

        <label>Password:</label><br />
        <div className="password-wrapper">
          <input
            onChange={change}
            name="password"
            placeholder="Create password"
            type={showPassword ? "text" : "password"}
            required
          />
          <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "👁️" : "👁️‍🗨️"}
          </span>
        </div>

        <button type="submit">Register</button>

        <Link className="login-link" to="/log">Already have an account? Login</Link>
      </form>
    </>
  );
}

export default Register;
