import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Fill all fields");
      return;
    }

    try {
      const res = await API.post("/auth/login", { email, password });

      localStorage.setItem("token", res.data.token);

      navigate("/tasks");
    } catch (err: any) {
      console.error(err);
      alert(err?.response?.data?.message || "Login error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      
      <div className="backdrop-blur-lg bg-white/20 p-8 rounded-2xl shadow-2xl w-80 border border-white/30">
        <h2 className="text-2xl font-bold text-white text-center mb-6">
          Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-3 rounded-lg bg-white/80 outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-4 rounded-lg bg-white/80 outline-none"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-black text-white p-2 rounded-lg hover:opacity-80 transition"
        >
          Login
        </button>
      </div>
    </div>
  );
}