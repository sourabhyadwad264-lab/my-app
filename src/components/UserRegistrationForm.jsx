import React, { useState } from "react";
import './Form.css'

function UserRegistrationForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  // Validation Function
  const validate = () => {
    let newErrors = {};
    // Required Validation
    if (!formData.firstName.trim()) {
      newErrors.firstName = "First Name is required";
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }
    // Email Validation
    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (
      formData.email &&
      !emailPattern.test(formData.email)
    ) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    }
    if (!formData.confirmPassword) {
      newErrors.confirmPassword =
        "Confirm Password is required";
    }
    // Password Match Validation
    if (
      formData.password &&
      formData.confirmPassword &&
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }
    return newErrors;
  };
  // Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccessMessage("");
    } else {
      setErrors({});
      setSuccessMessage(
        "Registration Successful!"
      );
      console.log(formData);
      // Reset Form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: ""
      });
    }
  };
  return (
    //JSX Structure
    <div className="container">
      <div className="form-container-rf">
        <h2>User Registration Form</h2>
        <form onSubmit={handleSubmit}>
          {/* First Name */}
          <div className="form-group">
            <label>First Name</label>
            <div className="input-wrapper">
              <input
                type="text"
                name="firstName"
                placeholder="Enter your first name"
                value={formData.firstName}
                onChange={handleChange}
              />
              {errors.firstName && (
                <p className="error">
                  {errors.firstName}
                </p>
              )}
            </div>
          </div>
          {/* Last Name */}
          <div className="form-group">
            <label>Last Name</label>
            <div className="input-wrapper">
              <input
                type="text"
                name="lastName"
                placeholder="Enter your last name"
                value={formData.lastName}
                onChange={handleChange}
              />
              {errors.lastName && (
                <p className="error">
                  {errors.lastName}
                </p>
              )}
            </div>
          </div>
          {/* Email */}
          <div className="form-group">
            <label>Email</label>
            <div className="input-wrapper">
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && (
                <p className="error">
                  {errors.email}
                </p>
              )}
            </div>
          </div>
          {/* Password */}
          <div className="form-group">
            <label>Password</label>
            <div className="input-wrapper">
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password && (
                <p className="error">
                  {errors.password}
                </p>
              )}
            </div>
          </div>
          {/* Confirm Password */}
          <div className="form-group">
            <label>Confirm Password</label>
            <div className="input-wrapper">
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              {errors.confirmPassword && (
                <p className="error">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          </div>
          <button type="submit">
            Register
          </button>
        </form>
        {successMessage && (
          <div className="success">
            {successMessage}
          </div>
        )}
      </div>
    </div>
  );
}
export default UserRegistrationForm;