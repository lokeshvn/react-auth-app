import React, { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard";
import AuthContainer from "./components/AuthContainer";
import "./App.css";

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';


function App() {
  // In App.js
  const [user, setUser] = useState(null); // Holds { email: "..." }
  // const [isLoggedIn, setIsLoggedIn] = useState(false);
  const isLoggedIn = !!user; // Converts user object to true/false
  const [view, setView] = useState("login");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [Message, setMessage] = useState("");

  // Persist login state
  // useEffect(() => {
  //   const status = localStorage.getItem("isLogged");
  //   if (status === "true") setIsLoggedIn(true);
  //   const savedUser = localStorage.getItem("user");
  //   if (savedUser) setUser(JSON.parse(savedUser));
  // }, []);
  // On Load
  // useEffect(() => {
  //   const savedUser = localStorage.getItem("user");
  //   if (savedUser) setUser(JSON.parse(savedUser));
  // }, []);

  // useEffect(() => {
  //   const savedUser = localStorage.getItem("user");
  //   if (savedUser) {
  //     try {
  //       setUser(JSON.parse(savedUser));
  //     } catch (e) {
  //       console.error("Failed to parse user:", e);
  //     }
  //   }
  // }, []);

  // In App.js
  // const [user, setUser] = useState(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true); // New state

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsCheckingAuth(false); // Done checking!
    console.log("Saved User from Storage:", JSON.parse(savedUser));
  }, []);

  // Don't render anything until the check is finished
  if (isCheckingAuth) return <div>Loading...</div>;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.email.includes("@"))
      newErrors.email = "Invalid email format.";
    if (formData.password.length < 6)
      newErrors.password = "Password must be 6+ characters.";
    if (view === "signup" && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // const handleLogin = (e) => {
  //   e.preventDefault();
  //   if (validate()) {
  //     setIsLoggedIn(true);
  //     localStorage.setItem("isLogged", "true");
  //   }
  // };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setIsLoading(true);
    try {
      // We send data to a fake endpoint
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
          }),
          headers: { "Content-type": "application/json; charset=UTF-8" },
        },
      );

      const json = await response.json();

      // Simulate successful login
      console.log("Server Response:", json);
      // setIsLoggedIn(true);
      localStorage.setItem("isLogged", "true");
    } catch (error) {
      console.error("Login Error:", error);
      setErrors({ form: "Could not connect to server." });
    } finally {
      setIsLoading(false);
    }

    // 1. Create the object
    const userData = { email: formData.email };

    // 2. Set the state
    setUser(userData);
    console.log("Saving to Storage:", userData);
    // 3. Persist
    localStorage.setItem("user", JSON.stringify(userData));
    setMessage("Successfully logged in!");
    setTimeout(() => setMessage(""), 3000);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Registration Successful!");
      setView("login");
    }
  };

  // const handleLogout = () => {
  //   setIsLoggedIn(false);
  //   localStorage.removeItem("isLogged");
  // };
  // On Logout
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  // In App.js
  const handleReset = () => {
    console.log("Reset clicked");
    setFormData({ email: "", password: "", confirmPassword: "" });
    setErrors({});
  };

  return (
    <div className="App">
      {/* Notification Layer */}
    {Message && <div className="toast-notification">{Message}</div>}
      {user ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : (
        <AuthContainer
          view={view}
          setView={setView}
          data={formData}
          update={handleChange}
          onLogin={handleLogin}
          onSignup={handleSignup}
          errors={errors}
          isLoading={isLoading}
          onReset={handleReset}
        />
      )}
    </div>
  );
}

export default App;

// import logo from "./logo.svg";
// import { useState ,useEffect } from "react";
// import "./App.css";
// import Login from "./components/Login.js";
// import Signup from "./components/Signup.js";

// // function App() {
// //   const [view, setView] = useState('login');

// //   return (
// //     <div>
// //       {/* Navigation Buttons */}
// //       <button className={view === 'login' ? 'active-tab' : ''}
// //       onClick={() => setView('login')}>Login</button>
// //       <button className={view === 'signup' ? 'active-tab' : ''}
// //       onClick={() => setView('signup')}>Sign Up</button>

// //       {/* Conditional Rendering */}
// //       {view === 'login' ? <Login /> : <Signup />}
// //     </div>
// //   );
// // }

// function App() {
//   const [isLoading, setIsLoading] = useState(false);

//   // 2. This runs ONCE when the app starts
//   useEffect(() => {
//     // Check the "sticky note" (localStorage)
//     const status = localStorage.getItem("isLogged");
//     // If the note says "true", update the state to match
//     if (status === "true") {
//       setIsLoggedIn(true);
//     }
//   }, []);  // <--- The [] means "Run this only on the first load"

//   const [view, setView] = useState("login");
//   // In App.js
//   // const [isLoggedIn, setIsLoggedIn] = useState(false);
//   // 1. When the component first loads, check if the user was already logged in
//   const [isLoggedIn, setIsLoggedIn] = useState(
//     localStorage.getItem("isLogged") === "true",
//   );

//   // Inside App.js
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData, // Copy the existing data (Spread operator)
//       [name]: value, // Update only the field that changed
//     });
//   };

//   const handleReset = () => {
//     setFormData({
//       email: "",
//       password: "",
//       confirmPassword: "",
//     });
//   };

//   // This is the function that actually "logs in" the user
//   // const handleLogin = (e) => {
//   //   e.preventDefault();
//   //   console.log("Validating with:", formData.email);

//   //   // For now, we simulate success
//   //   setIsLoggedIn(true);
//   //   localStorage.setItem('isLogged', 'true'); // Save to browser memory
//   // };

//   // const handleSignup = (e) => {
//   //   e.preventDefault();

//   //   // Logic: Check if passwords match
//   //   if (formData.password !== formData.confirmPassword) {
//   //     alert("Passwords do not match!");
//   //     return;
//   //   }

//   //   alert("Registration Successful! Please login.");

//   //   // Action: Switch view back to login and clear passwords
//   //   setView("login");
//   //   setFormData({ ...formData, password: "", confirmPassword: "" });
//   // };
//   const handleSignup = (e) => {
//     e.preventDefault();

//     // Call the validation function
//     const isValid = validate();

//     if (isValid) {
//       // 1. START LOADING (Disables the button)
//       setIsLoading(true);

//       // 2. SIMULATE A NETWORK DELAY (Wait 2 seconds)
//       setTimeout(() => {
//         // 3. STOP LOADING
//         setIsLoading(false);

//         // This is where your future Database "INSERT" logic will go
//         alert("Registration Successful! Redirecting to Login...");

//         // Switch view back to login and clear sensitive fields
//         setView("login");
//         setFormData({ ...formData, password: "", confirmPassword: "" });

//         // Clear any old error messages
//         setErrors({});
//       }, 2000);
//     } else {
//       console.log("Validation failed. Check the red text on screen.");
//     }
//   };

//   // 3. Update Logout to clear it
//   // const handleLogout = () => {
//   //   setIsLoggedIn(false);
//   //   localStorage.removeItem("isLogged"); // Delete from browser memory
//   // };

//   const handleLogout = () => {
//     setIsLoggedIn(false);
//     localStorage.removeItem("isLogged"); // Wipes the "key" from the browser
//     alert("You have been logged out.");
//   };

//   const [errors, setErrors] = useState({});

//

//   // console.log("Current Loading State:", isLoading); // to check isloading
//   return (
//     <div className="App">
//       {isLoggedIn ? (
//         <Dashboard onLogout={handleLogout} />
//       ) : (
//         <div className="auth-container">
//           {/* Your tab navigation and form code here */}
//           {/* Navigation "Tabs" inside the card boundary */}
//           <nav className="tab-group">
//             <button
//               className={view === "login" ? "active-tab" : "tab"}
//               onClick={() => {
//                 setView("login");
//                 // Keep email, but wipe passwords for security/clarity
//                 setFormData((prev) => ({
//                   ...prev,
//                   password: "",
//                   confirmPassword: "",
//                 }));
//                 setErrors({}); // Also clear old error messages!
//               }}
//             >
//               Login
//             </button>
//             <button
//               className={view === "signup" ? "active-tab" : "tab"}
//               onClick={() => {
//                 setView("signup");
//                 setFormData((prev) => ({
//                   ...prev,
//                   password: "",
//                   confirmPassword: "",
//                 }));
//                 setErrors({});
//               }}
//             >
//               Sign Up
//             </button>
//           </nav>

//           {/* The Form Content */}
//           <div className="form-content">
//             {view === "login" ? (
//               <Login
//                 data={formData}
//                 update={handleChange}
//                 onReset={handleReset}
//                 onLogin={handleLogin}
//                 errors={errors}
//                 isLoading={isLoading}
//               />
//             ) : (
//               <Signup
//                 data={formData}
//                 update={handleChange}
//                 onReset={handleReset}
//                 onSignup={handleSignup}
//                 errors={errors} // Don't forget this!
//                 isLoading={isLoading}
//               />
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
// export default App;
