import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "../pages/home/Home";
import Register from "../pages/register/Register";
import Login from "../pages/login/Login";

import ProtectedRoute from "./ProtectedRoute";
import GuestRoute from "./GuestRoute";
import RoleRoute from "./RoleRoute";

const Router =() =>{
  return (
    <Routes>
<Route path="/" element={<Home />} />
<Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />      
<Route path="/login" element={<GuestRoute><Login/></GuestRoute>} />
    </Routes>
  );
}

export default Router;