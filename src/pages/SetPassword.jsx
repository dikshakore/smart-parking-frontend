import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import "../assets/styles/SetPassword.css";

const SetPassword = () => {

  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    localStorage.setItem("adminPassword", password);
    localStorage.setItem("token", "admin-token");

    navigate("/dashboard");
  };

  return (
    <div className="password-container">

      <form className="password-box" onSubmit={handleSubmit}>

        <h2>Set Password</h2>

        <input
          type="password"
          placeholder="Enter New Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button type="submit">
          Save Password
        </button>

      </form>

    </div>
  );
};

export default SetPassword;