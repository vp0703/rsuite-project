import React from "react";
import { Navbar, Nav } from "rsuite";
import { Link } from "react-router-dom";
const AppNavbar = () => {
  return (
    <Navbar>
      <Navbar.Brand>Quizz</Navbar.Brand>

      <Nav>
        <Nav.Item>Home</Nav.Item>
        <Nav.Item>Blog</Nav.Item>
        <Nav.Item>About</Nav.Item>
      </Nav>

      <Nav style={{ display: "flex", gap: "15px" }}>
       
       <Link to="/register">Signup</Link>
       <Link to="/login">Login</Link>
       
      </Nav>
    </Navbar>
  );
};

export default AppNavbar;