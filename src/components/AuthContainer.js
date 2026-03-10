import React from 'react';
import Login from './login';
import Signup from './signup';
import './AuthContainer.css';

function AuthContainer({ 
  view, 
  setView, 
  data, 
  update, 
  onLogin, 
  onSignup, 
  errors, 
  isLoading ,
   onReset
}) {
  return (
    <div className="auth-container">
      {/* Dynamic Header */}
      <h2>{view === 'login' ? 'Login' : 'Create Account'}</h2>

      {/* Conditional Rendering of Forms */}
      <div className="form-content">
        {view === 'login' ? (
          <Login 
            data={data} 
            update={update} 
            onLogin={onLogin} 
            errors={errors}
            isLoading={isLoading}
            onReset={onReset}
          />
        ) : (
          <Signup 
            data={data} 
            update={update} 
            onSignup={onSignup} 
            errors={errors}
            isLoading={isLoading}
          />
        )}
      </div>

      {/* Navigation Toggle */}
      <button 
        className="toggle-button"
        onClick={() => setView(view === 'login' ? 'signup' : 'login')}
      >
        {view === 'login' 
          ? "Don't have an account? Sign Up" 
          : "Already have an account? Login"}
      </button>
    </div>
  );
}

export default AuthContainer;