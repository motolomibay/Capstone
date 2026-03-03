import React, { useState } from "react";
import "./Login.css";
import Header from '../Header/Header';

const Login = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [open, setOpen] = useState(true);

  const login = async (e) => {
    e.preventDefault();

    let login_url = window.location.origin + "/djangoapp/login";

    const res = await fetch(login_url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        "userName": userName,
        "password": password,
      }),
    });

    const json = await res.json();
    if (json.status != null && json.status === "Authenticated") {
      sessionStorage.setItem('username', json.userName);
      window.location.href = window.location.origin;
    } else {
      alert("The user could not be authenticated.");
    }
  };

  if (!open) {
    window.location.href = window.location.origin;
  }

  return (
    <div>
      <Header />
      <div className="login_container" style={{ width: "50%" }}>
        <div className="header" style={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
          <span className="text" style={{ flexGrow: "1" }}>Login</span>
          <div style={{ display: "flex", flexDirection: "row", justifySelf: "end", alignSelf: "start" }}>
            <a href="/" onClick={() => { setOpen(false); }} style={{ justifyContent: "space-between", alignItems: "flex-end" }}>
              X
            </a>
          </div>
          <hr />
        </div>

        <form onSubmit={login}>
          <div className="inputs">
            <div className="input">
              <input type="text" name="username" placeholder="Username" className="input_field" onChange={(e) => setUserName(e.target.value)} />
            </div>

            <div className="input">
              <input name="psw" type="password" placeholder="Password" className="input_field" onChange={(e) => setPassword(e.target.value)} />
            </div>
          </div>
          <div className="submit_panel">
            <input className="submit" type="submit" value="Login" />
          </div>
        </form>

        <div className="signup_link">
          <a href="/register">Don't have an account? Register Here</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
