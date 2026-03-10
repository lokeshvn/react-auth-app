import './Profile.css';

function Profile({ user, onLogout }) {
  return (
    <div className="profile-container">
      <h2>User Profile</h2>
      <div className="profile-card">
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Member Since:</strong> March 2026</p>
      </div>
      <button onClick={onLogout} className="logout-btn">
        Logout
      </button>
    </div>
  );
}

export default Profile;