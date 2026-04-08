import React from 'react';
import './Profile.css';

const Profile = () => {
  return (
    <div className="profile-screen-container">
      <div className="profile-header">
        <h2 className="profile-title">Account Settings</h2>
      </div>
      
      <div className="profile-content">
        <div className="profile-user-info">
          <div className="profile-avatar-container">
            <img 
              src="https://i.pravatar.cc/150?u=1" 
              alt="Profile avatar" 
              className="profile-avatar"
            />
            <div className="profile-camera-icon">
              <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10.8 1.2H8.925L8.4 0H3.6L3.075 1.2H1.2C0.54 1.2 0 1.74 0 2.4V8.4C0 9.06 0.54 9.6 1.2 9.6H10.8C11.46 9.6 12 9.06 12 8.4V2.4C12 1.74 11.46 1.2 10.8 1.2ZM6 7.8C4.674 7.8 3.6 6.726 3.6 5.4C3.6 4.074 4.674 3 6 3C7.326 3 8.4 4.074 8.4 5.4C8.4 6.726 7.326 7.8 6 7.8Z" fill="white"/>
              </svg>
            </div>
          </div>
          
          <div className="profile-user-details">
            <h3 className="profile-name">Marry Doe</h3>
            <p className="profile-email">Marry@Gmail.Com</p>
          </div>
        </div>
        
        <p className="profile-description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquam Erat Voluptua.
        </p>
      </div>
    </div>
  );
};

export default Profile;
