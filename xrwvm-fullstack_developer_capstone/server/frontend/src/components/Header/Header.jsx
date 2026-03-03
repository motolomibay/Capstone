import React from 'react';

const Header = () => {
  const logout = async () => {
    let logout_url = window.location.origin + "/djangoapp/logout";
    const res = await fetch(logout_url, {
      method: "GET",
    });

    const json = await res.json();
    if (json) {
      let username = sessionStorage.getItem('username');
      sessionStorage.removeItem('username');
      window.location.href = window.location.origin;
      alert("Logging out " + username + "...");
    } else {
      alert("The user could not be logged out.");
    }
  };

  let username = sessionStorage.getItem('username');
  let isLoggedIn = username != null && username !== "";

  return (
    <div style={{ backgroundColor: "#1a1a2e", padding: "10px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <a href="/" style={{ color: "white", textDecoration: "none", fontSize: "1.3rem", fontWeight: "bold" }}>
        Best Cars Dealership
      </a>
      <div>
        <a href="/" style={{ color: "white", textDecoration: "none", margin: "0 15px" }}>Home</a>
        <a href="/about" style={{ color: "white", textDecoration: "none", margin: "0 15px" }}>About Us</a>
        <a href="/contact" style={{ color: "white", textDecoration: "none", margin: "0 15px" }}>Contact Us</a>
        {isLoggedIn ? (
          <>
            <span style={{ color: "#e94560", margin: "0 15px" }}>{username}</span>
            <a href="#" onClick={logout} style={{ color: "white", textDecoration: "none", margin: "0 15px" }}>Logout</a>
          </>
        ) : (
          <>
            <a href="/login" style={{ color: "white", textDecoration: "none", margin: "0 15px" }}>Login</a>
            <a href="/register" style={{ color: "white", textDecoration: "none", margin: "0 15px" }}>Register</a>
          </>
        )}
      </div>
    </div>
  );
};

export default Header;
