import React from "react";
import { useSelector } from "react-redux";
import "./ProfileUi.css";

const ProfileUi = () => {
  const user = useSelector((state) => state.auth.user);

  if (!user) {
    return <h1 className="not-logged">Please Login</h1>;
  }

  return (
    <div className="profile-wrapper">
      <div className="profile-card">
        <img
          src={user.image}
          alt={user.username}
          className="profile-image"
        />

        <h2 className="profile-name">{user.username}</h2>
        <p className="profile-email">{user.email}</p>

        <div className="profile-actions">
          <button>Edit Profile</button>
          <button className="secondary-btn">Order History</button>
        </div>
      </div>
    </div>
  );
};

export default ProfileUi;