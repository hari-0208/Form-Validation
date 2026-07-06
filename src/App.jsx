import { useState } from "react";
import "./App.css";

function App() {
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cpassword, setCpassword] = useState("");

  const [error, setError] = useState({});
  const [successMsg, setSuccessMsg] = useState("");

  // Validations

  const validate = () => {
    let newError = {};

    // User Name

    if (username.trim() === "") {
      newError.username = "Username is required";
    }

    // Email

    if (email.trim() === "") {
      newError.email = "Email is required";
    } else if (!validateEmail(email)) {
      newError.email = "Enter valid email";
    }

    // Password

    if (password.trim() === "") {
      newError.password = "Password is required";
    } else if (password.length < 8) {
      newError.password = "Password must be at least 8 characters";
    }

    // Cpassword

    if (cpassword.trim() === "") {
      newError.cpassword = "Cpassword is required";
    } else if (cpassword !== password) {
      newError.cpassword = "Password does not match";
    }

    setError(newError);

    return Object.keys(newError).length === 0;
  };

  // Email Format

  const validateEmail = (email) => {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
  };

  // handleSubmit

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      setSuccessMsg("Form submited successfully");

      setUserName("");
      setEmail("");
      setPassword("");
      setCpassword("");
      setError({});

      setTimeout(() => {
        setSuccessMsg("");
      }, 3000);
    }
  };

  return (
    <>
      {/* Success Msg */}
      {successMsg && <div className="successMsg">{successMsg}</div>}
      <div className="container">
        <form className="form" onSubmit={handleSubmit}>
          <h1>Register</h1>

          <div className="input-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter Username"
              value={username}
              onChange={(e) => setUserName(e.target.value)}
            />
            <p className="error">{error.username}</p>
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <p className="error">{error.email}</p>
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <p className="error">{error.password}</p>
          </div>

          <div className="input-group">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Enter Confirm Password"
              value={cpassword}
              onChange={(e) => setCpassword(e.target.value)}
            />
            <p className="error">{error.cpassword}</p>
          </div>

          <button type="submit">Submit</button>
        </form>
      </div>
    </>
  );
}

export default App;
