import  React,{ useState } from "react";

// function Login() {
//   // We will add state and logic here
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//     const HandleLogin = (e) => {
//       e.preventDefault();  // Prevents the browser from reloading
//       // Add login logic here
//       alert(`Email: ${email}, Password: ${password}`);
//     };
//   return (
//     <form onSubmit={HandleLogin}>

//       <input
//         type="email"
//         placeholder="Enter Email"
//         onChange={(e) => setEmail(e.target.value)}
//       />
//       <input
//         type="password"
//         placeholder="Enter Password"
//         onChange={(e) => setPassword(e.target.value)}
//       />
//         <button type="submit">Login</button>
//     </form>
//   );
// }

// Change 'function Login()' to:
function Login({ data, update, onReset ,onLogin, errors,isLoading}) {
  return (
    <form onSubmit={onLogin } className="auth-form">
      <input
        name="email"
        value={data?.email}
        onChange={update}
        placeholder="Email"
      />
      {errors.email && <span className="error-text">{errors.email}</span>}
      <input
        name="password"
        type="password"
        value={data.password}
        onChange={update}
        placeholder="Password"
      />
      {errors.password && <span className="error-text">{errors.password}</span>}
      {/* Add this to fill the empty space aesthetically */}
      <div
        style={{ textAlign: "right", fontSize: "12px", marginBottom: "10px" }}
      >
        <a href="#">Forgot password?</a>
      </div>
      <div className="btn-group">
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Logging in..." : "Login"}
        </button>
        <button type="button" onClick={onReset}>
          Clear Fields
        </button>
      </div>
    </form>
  );
}

export default Login;
