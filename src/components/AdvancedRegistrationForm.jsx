import React, { useEffect, useState, useRef } from 'react';

export default function AdvancedRegistrationForm() {
  const initial = {
    fullName: '',
    email: '',
    age: '',
    password: '',
    confirmPassword: '',
    gender: '',
    role: '',
    studentId: '',
    acceptTerms: false,
  };

  const [formData, setFormData] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const [isValid, setIsValid] = useState(false);
  const skipValidation = useRef(false);

  // Single handleChange for all inputs
  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    const next = { ...formData, [name]: type === 'checkbox' ? checked : value };
    setFormData(next);
  }

  // Validation function (returns error map)
  function validate(data) {
    const err = {};
    if (!data.fullName || data.fullName.trim().length < 3) err.fullName = 'Full Name must be at least 3 characters.';
    if (!data.email || !data.email.includes('@')) err.email = 'E-mail must include @.';
    const ageNum = Number(data.age);
    if (!data.age || Number.isNaN(ageNum) || ageNum <= 18) err.age = 'Age must be older than 18.';
    if (!data.password || data.password.length < 6) err.password = 'Password must be at least 6 characters.';
    if (data.confirmPassword !== data.password) err.confirmPassword = 'Confirm Password must match.';
    if (!data.gender) err.gender = 'Please select a gender.';
    if (!data.role) err.role = 'Please select a role.';
    if (data.role === 'Student' && !data.studentId) err.studentId = 'Student ID is required for students.';
    if (!data.acceptTerms) err.acceptTerms = 'You must accept the terms.';
    return err;
  }

  // Live validation while typing
  useEffect(() => {
    if (skipValidation.current) return;
    const nextErrors = validate(formData);
    setErrors(nextErrors);
    setIsValid(Object.keys(nextErrors).length === 0);
  }, [formData]);

  function passwordStrength(pw) {
    if (!pw) return '';
    let score = 0;
    if (pw.length >= 6) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    if (score <= 1) return 'Weak';
    if (score === 2) return 'Fair';
    if (score === 3) return 'Good';
    return 'Strong';
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validate(formData);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      const payload = { ...formData };
      delete payload.confirmPassword;
      setSubmittedData(payload);
      // reset form after successful submission and clear errors
      skipValidation.current = true;
      setFormData(initial);
      setErrors({});
      setIsValid(false);
      // allow validation to resume
      setTimeout(() => (skipValidation.current = false), 0);
    } else {
      setSubmittedData(null);
    }
  }

  return (
    <div className="registration">
      <form className="reg-form" onSubmit={handleSubmit} noValidate>
        <h1 className="title">Registration Form</h1>

        <div className="section">
          <div className="section-header">Basic Info</div>

          <div className="field">
            <label>Full Name</label>
            <input name="fullName" value={formData.fullName} onChange={handleChange} />
            {errors.fullName && <div className="error">Error: {errors.fullName}</div>}
          </div>

          <div className="field">
            <label>Email</label>
            <input name="email" type="email" value={formData.email} onChange={handleChange} />
            {errors.email && <div className="error">Error: {errors.email}</div>}
          </div>

          <div className="field small">
            <label>Age</label>
            <input name="age" type="number" min="0" value={formData.age} onChange={handleChange} />
            {errors.age && <div className="error">Error: {errors.age}</div>}
          </div>
        </div>

        <div className="section">
          <div className="section-header green">Account Info</div>

          <div className="two-col">
            <div className="field">
              <label>Password</label>
              <input name="password" type="password" value={formData.password} onChange={handleChange} />
              <div className="hint">Strength: {passwordStrength(formData.password)}</div>
              {errors.password && <div className="error">Error: {errors.password}</div>}
            </div>

            <div className="field">
              <label>Confirm Password</label>
              <input name="confirmPassword" type="password" value={formData.confirmPassword} onChange={handleChange} />
              {errors.confirmPassword && <div className="error">Error: {errors.confirmPassword}</div>}
            </div>
          </div>
        </div>

        <div className="section">
          <div className="section-header yellow">Profile Info</div>

          <div className="two-col">
            <div className="field">
              <label>Gender</label>
              <div className="radios">
                <label>
                  <input type="radio" name="gender" value="Male" checked={formData.gender === 'Male'} onChange={handleChange} /> Male
                </label>
                <label>
                  <input type="radio" name="gender" value="Female" checked={formData.gender === 'Female'} onChange={handleChange} /> Female
                </label>
              </div>
              {errors.gender && <div className="error">Error: {errors.gender}</div>}
            </div>

            <div className="field">
              <label>Role</label>
              <select name="role" value={formData.role} onChange={handleChange}>
                <option value="">-- Select role --</option>
                <option value="Student">Student</option>
                <option value="Teacher">Teacher</option>
                <option value="Admin">Admin</option>
              </select>
              {errors.role && <div className="error">Error: {errors.role}</div>}

              {formData.role === 'Student' && (
                <div className="field nested">
                  <label>Student ID</label>
                  <input name="studentId" value={formData.studentId} onChange={handleChange} />
                  {errors.studentId && <div className="error">Error: {errors.studentId}</div>}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="section terms">
          <div className="section-header purple">Terms</div>
          <label className="terms-label">
            <input name="acceptTerms" type="checkbox" checked={formData.acceptTerms} onChange={handleChange} />
            I agree to the Terms and Conditions
          </label>
          {errors.acceptTerms && <div className="error">Error: {errors.acceptTerms}</div>}
        </div>

        <div className="actions">
          <button type="submit" disabled={!isValid}>Register</button>
        </div>
      </form>

      {submittedData && (
        <section className="summary">
          <div className="summary-header">Registration Summary</div>
          <div>Full Name: {submittedData.fullName}</div>
          <div>Email: {submittedData.email}</div>
          <div>Age: {submittedData.age}</div>
          <div>Gender: {submittedData.gender}</div>
          <div>Role: {submittedData.role}</div>
          {submittedData.role === 'Student' && <div>Student ID: {submittedData.studentId}</div>}
          <div>Accepted Terms: {submittedData.acceptTerms ? 'Yes' : 'No'}</div>
        </section>
      )}
    </div>
  );
}
