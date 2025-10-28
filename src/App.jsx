import React, { useEffect } from "react";
// import Contact from "./Components/Contact";

import "bootstrap/dist/css/bootstrap.min.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "./App.css";

import Register from "./Components/Register";
import Login from "./Components/Login";
import Home from "./Components/Home";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Profile from "./Components/Profile";
import { useState } from "react";
import { auth } from "./Components/firebase";
import Form from "./Components/Form";
import Card from "./Components/Card";

function App() {
  const [user, setUser] = useState();
  useEffect(() => {
    auth.onAuthStateChanged((user) => {
      setUser(user);
    });
  });
  return (
    <>
      {/* <Contact /> */}
      {/* <h1>App</h1> */}

      <Router>
        <div className="App">
          <div className="auth-wrapper">
            <div className="auth-inner">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route
                  path="/login"
                  element={user ? <Navigate to="/profile" /> : <Login />}
                />
                <Route path="/register" element={<Register />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/form" element={<Form />} />
                <Route path="/card" element={<Card />} />
              </Routes>
              <ToastContainer />
            </div>
          </div>
        </div>
      </Router>
    </>
  );
}

export default App;
