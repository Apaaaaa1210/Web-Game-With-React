import React, { useState } from "react";
import "./register.css";
import { supabase } from "../src/supabaseClient";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      alert("Password dan konfirmasi password tidak sama!");
      return;
    }

    const { data, error } = await supabase
      .from("users")
      .insert([{ username, password }]);

    if (error) {
      console.log(error);
      alert("Gagal mendaftar!");
    } else {
      console.log("Berhasil mendaftar:", data);
      alert("Berhasil mendaftar!");
      navigate("/login");
    }
  };

  return (
    <div className="login-container">
      <h2>Daftar</h2>
      <input
        type="text"
        placeholder="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <input
        type="password"
        placeholder="confirm password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />
      <button onClick={handleRegister}>Buat</button>
    </div>
  );
};

export default Register;
