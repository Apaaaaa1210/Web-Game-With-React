import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "../src/component/Navbar";
import Home from "../src/component/HomePage";
import Game from "../src/component/Game";
import Login from "../daftar/Login";
import Contact from "../src/component/Contact";
import News from "../src/component/News";

function App() {
  const [isAuth, setIsAuth] = useState(false);

  return (
    <div>
      {isAuth && <Navbar />}

      <Routes>
        <Route
          path="/"
          element={isAuth ? <Home /> : <Navigate to="/login" />}
        />
        <Route
          path="/Contact"
          element={isAuth ? <Contact /> : <Navigate to="/Contact" />}
        />
        <Route
          path="/Game"
          element={isAuth ? <Game /> : <Navigate to="/Game" />}
        />
        <Route
          path="/News"
          element={isAuth ? <News /> : <Navigate to="/News" />}
        />
        <Route path="/login" element={<Login setIsAuth={setIsAuth} />} />
      </Routes>
    </div>
  );
}

export default App;
