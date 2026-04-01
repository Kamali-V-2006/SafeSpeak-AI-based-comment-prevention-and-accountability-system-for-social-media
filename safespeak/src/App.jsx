import { Routes, Route } from "react-router-dom";
import "./App.css"
import Home from "./pages/Home.jsx";
import Auth from "./pages/Auth.jsx";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/auth" element={<Auth />} />

      <Route path="/dashboard" element={<Dashboard/>} />

      <Route path="/profile" element={<Profile/>}/>

      <Route path="/login" element={<Auth/>}/>

    </Routes>
  );
}

export default App;