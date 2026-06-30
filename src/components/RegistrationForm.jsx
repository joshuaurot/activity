import React, { useState } from 'react';
import InputField from './InputField';

function RegistrationForm() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear individual error as the user types
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    let localErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.username.trim()) {
      localErrors.username = 'Username is required.';
    } else if (formData.username.length < 3) {
      localErrors.username = 'Username must be at least 3 characters.';
    }

    if (!formData.email) {
      localErrors.email = 'Email address is required.';
    } else if (!emailRegex.test(formData.email)) {
      localErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.password) {
      localErrors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      localErrors.password = 'Password must be at least 6 characters.';
    }

    if (formData.password !== formData.confirmPassword) {
      localErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(localErrors);
    return Object.keys(localErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);
      console.log('Registration Data Submitted Successfully:', formData);
    } else {
      setIsSubmitted(false);
    }
  };

  return (
    <div className="form-container">
      {isSubmitted ? (
        <div className="success-panel">
          <h2>Registration Successful!</h2>
          <p>Welcome aboard, <strong>{formData.username}</strong>.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <h2>Create Account</h2>
          <p className="form-subtitle">Join our platform by filling out the details below.</p>

          <InputField
            label="Username"
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            error={errors.username}
            placeholder="Enter your username"
          />

          <InputField
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            placeholder="you@example.com"
          />

          <InputField
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            placeholder="Min. 6 characters"
          />

          <InputField
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
            placeholder="Re-enter your password"
          />

          <button type="submit" className="btn btn-primary">
            Register Now
          </button>
        </form>
      )}
    </div>
  );
}

export default RegistrationForm;