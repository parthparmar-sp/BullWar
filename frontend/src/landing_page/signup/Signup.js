import React, { useState } from "react";

const Signup = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    userId: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const toggleForm = () => {
    setIsSignUp(!isSignUp);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      userId: "",
      password: "",
    });
    setErrors({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      if (!/^\d{0,10}$/.test(value)) return;
    }
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (isSignUp) {
      if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required";

      if (!formData.email.trim()) {
        newErrors.email = "Email is required";
      } else if (!emailRegex.test(formData.email)) {
        newErrors.email = "Enter a valid email address";
      }

      if (!formData.phone.trim()) {
        newErrors.phone = "Phone number is required";
      } else if (!/^\d{10}$/.test(formData.phone)) {
        newErrors.phone = "Enter a valid 10-digit mobile number";
      }
    }

    if (!formData.userId.trim()) {
      newErrors.userId = "User ID is required";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (isSignUp) {
      alert("✅ Account created successfully!");
      setIsSignUp(false); // Switch to sign-in form
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        userId: "",
        password: "",
      });
    } else {
      alert("✅ Logged in successfully!");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div className="card p-4 shadow-sm" style={{ width: "100%", maxWidth: "450px" }}>
        <h4 className="text-center mb-4">
          {isSignUp ? "Create Zerodha Account" : "Sign In to Zerodha"}
        </h4>

        <form onSubmit={handleSubmit} noValidate>
          {isSignUp && (
            <>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  className={`form-control ${errors.fullName && "is-invalid"}`}
                  placeholder="Your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                />
                {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  className={`form-control ${errors.email && "is-invalid"}`}
                  placeholder="Enter email"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  className={`form-control ${errors.phone && "is-invalid"}`}
                  placeholder="10-digit mobile number"
                  value={formData.phone}
                  onChange={handleChange}
                />
                {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
              </div>
            </>
          )}

          {/* User ID (Always show) */}
          <div className="mb-3">
            <label className="form-label">User ID</label>
            <input
              type="text"
              name="userId"
              className={`form-control ${errors.userId && "is-invalid"}`}
              placeholder={isSignUp ? "Create user ID" : "Enter your ID"}
              value={formData.userId}
              onChange={handleChange}
            />
            {errors.userId && <div className="invalid-feedback">{errors.userId}</div>}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className={`form-control ${errors.password && "is-invalid"}`}
              placeholder={isSignUp ? "Create password" : "Enter password"}
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && <div className="invalid-feedback">{errors.password}</div>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className={`btn w-100 ${isSignUp ? "btn-success" : "btn-primary"}`}
          >
            {isSignUp ? "Sign Up" : "Sign In"}
          </button>
        </form>

        <p className="text-center mt-3 text-muted" style={{ fontSize: "0.9rem" }}>
          {isSignUp ? "Already have an account?" : "Don’t have an account?"}
          &nbsp;
          <button className="btn btn-link p-0" onClick={toggleForm}>
            {isSignUp ? "Sign In" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Signup;
