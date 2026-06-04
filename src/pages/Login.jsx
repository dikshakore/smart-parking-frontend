import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { FaParking } from "react-icons/fa";

import "../assets/styles/Login.css";

import { login } from "../services/authService";

const Login = () => {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    const response = await login(
      email.trim(),
      password.trim()
    );

    console.log(response);

    if (!response.success) {
      toast.error("Invalid Credentials");
      return;
    }

    if (response.firstLogin) {
      navigate("/set-password");
    } else {
      navigate("/dashboard");
    }
  };

  return (

    <div className="login-container">

      {/* LEFT SIDE */}

      <div className="login-left">

        <div className="overlay">

          <FaParking className="parking-icon" />

          <h1>
            Smart Parking
          </h1>

          <p>
            Management System
          </p>

        </div>

      </div>

      {/* RIGHT SIDE */}

      <div className="login-right">

        <form
          className="login-box"
          onSubmit={handleLogin}
        >

          <h2>
            Admin Login
          </h2>

          <p>
            Enter credentials to login
          </p>

          <input
            type="text"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button type="submit">
            Login
          </button>

        </form>

      </div>

    </div>
  );
};

export default Login;