import React, { useState } from "react";
import './Form.css'
function BookingForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    appointmentDate: "",
    appointmentTime: ""
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] =
    useState("");
  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  // Validation
  const validate = () => {
    let newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email =
        "Email is required";
    }
    const emailPattern =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (
      formData.email &&
      !emailPattern.test(formData.email)
    ) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone Number is required";
    }
    if (!formData.appointmentDate) {
      newErrors.appointmentDate = "Appointment Date is required";
    }
    if (!formData.appointmentTime) {
      newErrors.appointmentTime = "Appointment Time is required";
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
        "Appointment Booked Successfully!"
      );
      console.log(formData);
      // Reset Form
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        appointmentDate: "",
        appointmentTime: ""
      });
    }
  };
  return (
    <div className="container">
      <div className="form-container-bf">
        <h2>Clinic Booking Form</h2>
        <form onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="form-group">
            <label>Full Name</label>
            <div className="input-wrapper">
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
              />
              {errors.fullName && (
                <p className="error">
                  {errors.fullName}
                </p>
              )}
            </div>
          </div>
          {/* Email */}
          <div className="form-group">
            <label>Email</label>
            <div className="input-wrapper">
          <input type="email" name="email" placeholder="Enter your email"
            value={formData.email} onChange={handleChange} />
              {errors.email && (
                <p className="error">
                  {errors.email}
                </p>
              )}
            </div>
          </div>
          {/* Phone */}
          <div className="form-group">
            <label>Phone Number</label>
            <div className="input-wrapper">
              <input type="tel" name="phone" placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange} />
              {errors.phone && (
                <p className="error">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>
          {/* Appointment Date */}
          <div className="form-group">
            <label>Appointment Date</label>
            <div className="input-wrapper">
              <input
                type="date"
                name="appointmentDate"
                value={formData.appointmentDate}
                onChange={handleChange}
              />
              {errors.appointmentDate && (
                <p className="error">
                  {errors.appointmentDate}
                </p>
              )}
            </div>
          </div>
          {/* Appointment Time */}
          <div className="form-group">
            <label>Appointment Time</label>
            <div className="input-wrapper">
              <input
                type="time"
                name="appointmentTime"
                value={formData.appointmentTime}
                onChange={handleChange}
              />
              {errors.appointmentTime && (
                <p className="error">
                  {errors.appointmentTime}
                </p>
              )}
            </div>
          </div>
          <button type="submit">
            Book Appointment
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
export default BookingForm;