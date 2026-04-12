import { useState } from "react";
import { login } from "../services/loginService";
import "../styles/Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(username, password);
      setError("");
      // redirect logic here later
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="container">
      <form className="card" onSubmit={onSubmit}>
        <div className="title">Movie Reservation</div>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>

        {error && <div className="error">{error}</div>}
      </form>
    </div>
  );
}

export default Login;