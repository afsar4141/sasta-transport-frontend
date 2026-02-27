import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import DriverRegister from "./pages/Driver/DriverRegister";
import ShopRegister from "./pages/Shop/ShopRegister";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/driver-register" element={<DriverRegister />} />
        <Route path="/shop-register" element={<ShopRegister />} />
      </Routes>
    </Router>
  );
}

export default App;