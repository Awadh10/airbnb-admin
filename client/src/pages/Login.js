import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email, password,
      });

      localStorage.setItem("token", res.data.token);
      window.location.href = "/";
      
    } catch (err) {
      setError(err.response?.data?.error || "Login Failed");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="p-6 bg-white shadow-lg rounded-lg w-80">
        <h2 className="text-xl font-bold mb-4">Login</h2>

        {error && <p className="text-red-600 mb-2">{error}</p>}

        <input className="w-full p-2 border mb-2" placeholder="Email"
          value={email} onChange={(e)=>setEmail(e.target.value)}
        />

        <input className="w-full p-2 border mb-3" placeholder="Password" type="password"
          value={password} onChange={(e)=>setPassword(e.target.value)}
        />

        <button onClick={login}
          className="w-full bg-blue-600 text-white p-2 rounded">
          Login
        </button>
      </div>
    </div>
  );
}
