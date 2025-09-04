import React, { useContext } from "react";
import { AuthContext } from "./AuthContext";

function App() {
  const { isLoggedIn, login, logout } = useContext(AuthContext);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {isLoggedIn ? (
        <>
          <h1>Welcome Back 🎉</h1>
          <button
            onClick={logout}
            style={{
              padding: "10px 20px",
              backgroundColor: "red",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              marginTop: "20px",
            }}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <h1>Please Log In 🔑</h1>
          <button
            onClick={login}
            style={{
              padding: "10px 20px",
              backgroundColor: "green",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              marginTop: "20px",
            }}
          >
            Login
          </button>
        </>
      )}
    </div>
  );
}

export default App;
