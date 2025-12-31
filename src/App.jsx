// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Tracking from "./pages/Tracking";
import History from "./pages/History";
import Rewards from "./pages/rewards";
import Layout from "./components/Layout";

function App() {
  return (
    <Router>
      <Routes>
        {/* Pages without Navbar/Footer */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Pages with Navbar/Footer */}
        <Route
          path="/dashboard"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />
        <Route
          path="/tracking"
          element={
            <Layout>
              <Tracking />
            </Layout>
          }
        />
        <Route
          path="/history"
          element={
            <Layout>
              <History />
            </Layout>
          }
        />
        <Route
          path="/rewards"
          element={
            <Layout>
              <Rewards />
            </Layout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
