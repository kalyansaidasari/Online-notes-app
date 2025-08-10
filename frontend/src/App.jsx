import { BrowserRouter, Route, Routes } from "react-router-dom";
import Register from "./components/Register";

import './App.css'
import Login from "./components/Login";
import HomePage from "./components/HomePage";
import MyFiles from "./components/MyFiles";
import Profile from "./components/Profile";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Register/>} />
          <Route path="/log" element={<Login />} />
          <Route path="/homepage" element={<HomePage/>} />
          <Route path="/myfiles" element={<MyFiles/>} />
          <Route path="/profile" element={<Profile/>} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
export default App;
