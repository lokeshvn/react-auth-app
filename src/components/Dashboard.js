// components/Dashboard.js
import React from "react";
import Profile from "./Profile";


function Dashboard({ user, onLogout }) {
  console.log("Dashboard user prop:", user);
  return (
    <div className="dashboard">
      <nav>
        <h1>Welcome to the Real Dashboard!</h1>
        <p>Hello, {user?.email}!</p>
      </nav>

      {/* <button onClick={onLogout}>Logout</button> */}
      <Profile user={user} onLogout={onLogout} />
    </div>
  );
}

export default Dashboard;
