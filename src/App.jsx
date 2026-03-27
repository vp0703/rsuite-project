import React from "react";

import AppNavbar from "./components/Navbar";
import Router from "./routes/Router";
function App() {
  return (
    <div style={{ padding: 20 }}>
      <AppNavbar />
      <Router/>
    </div>
  );
}

export default App;