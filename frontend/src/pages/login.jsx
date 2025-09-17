import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaLock, FaSignInAlt } from "react-icons/fa";
import loginImage from "../assets/image.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/systems/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ systemEmail: email, password }),
      });

      const data = await res.json();

      if (data.success) {
        console.log("Login response:", data);
        const systemName = data.system?.systemName;
        const officeID = data.system?.officeID;

        if (systemName) {
          localStorage.setItem("systemName", systemName);
        }
        if (officeID) {
          localStorage.setItem("officeID", officeID);
        }

        navigate("/dashboard", { state: { system: data.system } });
      } else {
        setMessage(data.message);
      }
    } catch (err) {
      console.error(err);
      setMessage("Error connecting to server");
    }
  };

  return (
    <div className="flex h-screen w-screen font-sans antialiased">
      {/* Left Side: Modern Login Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-gradient-to-br from-blue-100 to-green-100">
        <div className="w-full max-w-md bg-white p-10 rounded-3xl shadow-2xl border border-gray-200">
          <div className="flex flex-col items-center mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              Welcome Back
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Sign in to continue to your dashboard
            </p>
          </div>

          {message && (
            <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6 text-center text-sm font-medium border border-red-200">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-300"
                required
              />
            </div>
            <div className="relative">
              <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-300"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-3 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              <FaSignInAlt /> Sign In
            </button>
          </form>
        </div>
      </div>

      {/* Right Side: Visual Image */}
      <div
        className="hidden md:block md:w-1/2 bg-cover bg-center"
        style={{ backgroundImage: `url(${loginImage})` }}
      >
        <div className="h-full w-full bg-black bg-opacity-40 flex items-center justify-center">
          <div className="text-center text-white p-8">
            <h2 className="text-4xl font-bold mb-4">
              Your Complete Asset Management Solution
            </h2>
            <p className="text-lg">
              Streamline your processes, manage assets, and generate reports
              with ease.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
