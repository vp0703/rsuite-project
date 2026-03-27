import React from "react";
import { Button } from "rsuite";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { http } from "../../api/http";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { decodeToken } from "../../utils/decodeToken";


const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const {login} =useAuth();

  const message = location.state?.message;
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await http.post("/api/auth/login", formData);
      console.log("response:", response.data);
      const token = response.data.content?.token;
      const decode = decodeToken(token);
      if (!decode){
        setError("Login failed due to invalid token");
        return;
      }
      login({
        token: token,
        user: decode.user,
        role: decode.role,
      });
      localStorage.setItem("token", token);
      alert("Login Successful");

      setError("");
      navigate("/");
    } catch (error) {
      console.error("Login failed:", error.response?.data);

      if(error.response?.status ===404){
        setError("User not found. try signing up.");
      }
      else{
        setError("invalid username or password");
      }
    }
  };
  return (

    <div style={{height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(#0f131a)",
        fontFamily: "Arial, sans-serif",}}>

      <div style={{background: "white",
          padding: "40px",
          width: "380px",
          borderRadius: "10px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",}}>

        <h2 style={{textAlign:"center", color: "#808080"}}>Login Page</h2>

        {message && (
          <p style={{color: "red", textAlign: "center"}}>{message}</p>
        )}

        {error && (
          <p style = {{color: "red", textAlign: "center"}}>{error}</p>
        )}

        <form onSubmit={handleSubmit}>
          <label style={{ color: "#808080" }}>Username</label>
          <input 
            type="text"
            name="email"
            placeholder="Enter username"
            value={formData.email}
            onChange={handleChange}
            style={{width:"100%",padding:"10px",marginBottom:"15px", color: "#cccccc"
  }}
          />

          <label style={{ color: "#808080" }}>Password</label>
          <input 
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            style={{width:"100%",padding:"10px",marginBottom:"20px", color: "#cccccc" }}
          />

          <Button appearance="primary" block type="submit">
            Login
          </Button>
        </form>
        <p style={{ textAlign: "center", marginTop: "10px", color:"#808080" }}>
          Don't have an account? <Link to="/register">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
