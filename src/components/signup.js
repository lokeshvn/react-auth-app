import React, {useState } from 'react';

// function Signup() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');

//   const handleSignup = (e) => {
//     e.preventDefault();
//     if (password !== confirmPassword) {
//       alert("Passwords do not match!");
//       return;
//     }
//     alert(`Signing up with: ${email}`);
//   };

//   return (
//     <form onSubmit={handleSignup}>
      
//       <input 
//         type="email" 
//         placeholder="Email" 
//         onChange={(e) => setEmail(e.target.value)} 
//       />
//       <input 
//         type="password" 
//         placeholder="Password" 
//         onChange={(e) => setPassword(e.target.value)} 
//       />
//       <input 
//         type="password" 
//         placeholder="Confirm Password" 
//         onChange={(e) => setConfirmPassword(e.target.value)} 
//       />
//       <button type="submit">Sign Up</button>
//     </form>
//   );
// }

// src/components/Signup.js

function Signup({ data, update,onReset,onSignup, errors, isLoading }) {
  return (
    <form onSubmit={onSignup}>
      <input 
        name="email" 
        value={data.email}    // This looks at App.js state
        onChange={update}     // This triggers the function in App.js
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

      <input 
        name="confirmPassword" 
        type="password"
        value={data.confirmPassword} 
        onChange={update} 
        placeholder="Confirm Password" 
      />
         {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
      <div className="btn-group">
      <button type="submit" disabled={isLoading}>
          {isLoading ? "Registering..." : "Register"}
        </button>
      <button type="button" onClick={onReset}>Clear Fields</button>
        </div>
    </form>
  );
}

export default Signup;