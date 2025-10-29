import React, { useState } from "react";
import './Login.css';
import { Col,Row } from "reactstrap";


function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Example static login (replace with API call in real app)
    if (username === ("alex"||"Alex") && password === "alex@123") {
      localStorage.setItem("authUser", JSON.stringify({ username }));
      onLogin();
    } else {
      setError(<h6 style={{color: "#96b90eff" }}>"Invalid username or password"</h6>);
    }
  };

  return (
    <div className="d-flex flex-column align-items-center mt-5 ">
      <h2 style={{ color: "white" }} > Discover Your Next Read</h2>
      <Row>

<Col md="12" className="p-5">

      <form
        onSubmit={handleLogin}
        className="p-3 border rounded"
        style={{ width: "500px" }}
      >
        <div className="mb-3">
          <label className="form-label">Username</label>
          <input
            type="text"
            className="form-control"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span>Example static login (replace with API call in real app) Kindly use name"alex",pass"alex@123"</span>
        </div>
        {error && <div className="text-danger mb-2">{error}</div>}
        <button className="btn btn-primary w-100" type="submit">
          <i className="fas fa-sign-in-alt me-2"></i> Login
        </button>
      </form>
      </Col>
      </Row>
    </div>
  );
}

export default Login;
