import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Trains from "./components/Trains";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

 
      <div className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/trains" element={<Trains />} />

        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
