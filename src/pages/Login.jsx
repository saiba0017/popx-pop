import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../components/InputField';
import Button from '../components/Button';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isFormValid = email.trim() !== '' && password.trim() !== '';

  const handleLogin = (e) => {
    e.preventDefault();
    if (isFormValid) {
      navigate('/profile');
    }
  };

  return (
    <div className="screen-container">
      <h1 className="screen-title">Signin to your<br/>PopX account</h1>
      <p className="screen-subtitle">Lorem ipsum dolor sit amet,<br/>consectetur adipiscing elit,</p>
      
      <form onSubmit={handleLogin} className="auth-form">
        <InputField 
          label="Email Address" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          placeholder="Enter email address" 
        />
        <InputField 
          label="Password" 
          type="password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          placeholder="Enter password" 
        />
        
        <Button variant={isFormValid ? 'primary' : 'disabled'} disabled={!isFormValid}>
          Login
        </Button>
      </form>
    </div>
  );
};

export default Login;
