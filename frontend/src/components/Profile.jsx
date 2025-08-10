import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const [user, setUser ] = useState({
    username: '',
    email: '',
    password: ''
  });

  const [newPassword, setNewPassword] = useState('');
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const username = localStorage.getItem('username') || 'Guest';
    const email = localStorage.getItem('email') || 'guest@example.com';
    const password = localStorage.getItem('password') || '********';

    setUser ({ username, email, password });
  }, []);

  const handleChangePassword = async () => {
    if (!newPassword.trim()) {
      alert("Enter new password");
      return;
    }

    try {
      await axios.post('http://localhost:1234/api/user/changepassword', {
        email: user.email,
        newPassword
      });

      alert('Password updated successfully!');
      setNewPassword('');
    } catch (err) {
      console.error(err);
      alert('Failed to update password');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("email");
    localStorage.removeItem("username");
    localStorage.removeItem("password");
    alert("Logged out successfully!");
    navigate("/");
  };

  return (
    <div className="profile-wrapper">
      <div className="profile-box">
        <h1>My Profile</h1>
        <div className="profile-icon-large" />
        <h2>{user.username}</h2>

        <div className="info">
          <label>Email:</label>
          <input type="text" value={user.email} readOnly />

          <label>Current Password:</label>
          <div className="password-field">
            <input
              type={showOldPassword ? "text" : "password"}
              value={user.password}
              readOnly
            />
            <span
              className="eye"
              onClick={() => setShowOldPassword(!showOldPassword)}
            >👁️</span>
          </div>

          <label>New Password:</label>
          <div className="password-field">
            <input
              type={showNewPassword ? "text" : "password"}
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <span
              className="eye"
              onClick={() => setShowNewPassword(!showNewPassword)}
            >👁️</span>
          </div>

          <button onClick={handleChangePassword}>Change Password</button>
          <button className="logout-button" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <style>{`
        * {
          box-sizing: border-box;
        }
        html, body {
          margin: 0;
          padding: 0;
          height: 100vh;
          width: 100vw;
          background: white;
          font-family: Arial, sans-serif;
          overflow: hidden;
        }
        .profile-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
        }
        .profile-box {
          background: white;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 0 15px rgba(0,0,0,0.1);
          text-align: center;
          width: 320px;
        }
        .profile-box h1 {
          color: black;
          margin-bottom: 20px;
        }
        .profile-icon-large {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          background: white;
          background-image: url("https://upload.wikimedia.org/wikipedia/commons/9/99/Sample_User_Icon.png");
          background-size: cover;
          background-position: center;
          border: 1px solid #ccc;
          margin: 0 auto 20px auto;
        }
        .info {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 10px;
        }
        .info label {
          text-align: left;
          font-weight: bold;
          margin-top: 10px;
        }
        .info input {
          width: 100%;
          padding: 8px;
          border-radius: 4px;
          border: 1px solid #333;
          background: #333;
          color: white;
        }
        .password-field {
          position: relative;
        }
        .password-field .eye {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          cursor: pointer;
          color: #ccc;
        }
        .info button {
          margin-top: 15px;
          padding: 10px;
          background: #333;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }
        .info button:hover {
          background: black;
        }

        .logout-button {
          background: white !important;
          color: red !important;
          border: none !important;
        }

        .logout-button:hover {
          background: red !important;
          color: white !important;
        }
      `}</style>
    </div>
  );
};

export default Profile;
