import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../components/InputField';
import Button from '../components/Button';
import './SharedScreen.css';
import './Signup.css';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="screen-container">
      <h1 className="screen-title mb-8">Create your<br/>PopX account</h1>
      
      <form onSubmit={handleSignup} className="auth-form signup-form">
        <InputField label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} required />
        <InputField label="Phone number" name="phone" value={formData.phone} onChange={handleChange} required />
        <InputField label="Email address" name="email" value={formData.email} onChange={handleChange} required />
        <InputField label="Password" type="password" name="password" value={formData.password} onChange={handleChange} required />
        <InputField label="Company name" name="company" value={formData.company} onChange={handleChange} />
        
        <div className="agency-selection">
          <label className="agency-label">Are you an Agency?<span className="required-star">*</span></label>
          <div className="radio-group">
            <label className="radio-label">
              <input type="radio" name="isAgency" value="yes" checked={formData.isAgency === 'yes'} onChange={handleChange} />
              <span className="radio-custom"></span> Yes
            </label>
            <label className="radio-label">
              <input type="radio" name="isAgency" value="no" checked={formData.isAgency === 'no'} onChange={handleChange} />
              <span className="radio-custom"></span> No
            </label>
          </div>
        </div>

        <div className="signup-button-wrapper">
          <Button variant="primary" className="mt-auto">
            Create Account
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Signup;
