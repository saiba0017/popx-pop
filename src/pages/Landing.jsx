import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import './Landing.css';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="screen-container landing-screen">
      <div className="landing-content">
        <h1 className="landing-title">Welcome to PopX</h1>
        <p className="landing-subtitle">Lorem ipsum dolor sit amet,<br/>consectetur adipiscing elit,</p>
      </div>
      
      <div className="landing-buttons">
        <Button variant="primary" onClick={() => navigate('/signup')} className="mb-4">
          Create Account
        </Button>
        <Button variant="secondary" onClick={() => navigate('/login')}>
          Already Registered? Login
        </Button>
      </div>
    </div>
  );
};

export default Landing;
