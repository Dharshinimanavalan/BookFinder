import React from "react";
import BookList from "./Booklist";

function Dashboard({ onLogout }) {
  const user = JSON.parse(localStorage.getItem("authUser"));

  return (
    <div className="text-center mt-5">
     <button
        className="btn btn-warning mx-2"
          style={{ float: "right" }}
        onClick={() => {
          localStorage.removeItem("authUser");
          onLogout();
        }}
      >
        <i className="fas fa-sign-out-alt "></i> Logout
      </button>
      <h2>Welcome, {user?.username} 🎉</h2>
     
      <BookList/>
    </div>
  );
}

export default Dashboard;
