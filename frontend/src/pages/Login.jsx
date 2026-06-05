import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/auth/login", {
        username,
        password,
      });

      setMessage(response.data.message);

      navigate("/employee");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Login failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="border p-6 rounded shadow bg-white w-96">

        <h1 className="text-2xl font-bold mb-4 text-center">
          EPMS Login
        </h1>

        {message && (
          <p className="text-center text-red-500 mb-3">
            {message}
          </p>
        )}

        <form onSubmit={handleLogin}>

          <input
            type="text"
            placeholder="Username"
            className="border p-2 w-full mb-3"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-2 w-full mb-3"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded w-full"
          >
            Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;