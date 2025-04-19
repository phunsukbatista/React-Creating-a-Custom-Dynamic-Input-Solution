import React, { useState } from 'react';
import DynamicInput from './components/DynamicInput';

const App = () => {
  const [formValues, setFormValues] = useState({
    fullName: '',
    email: '',
    age: '',
    acceptTerms: false,
    gender: '',
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (name, value) => {
    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    // Hardcoded validation for this example
    if (!formValues.fullName) newErrors.fullName = 'Full Name is required.';
    if (!formValues.email) newErrors.email = 'Email is required.';
    if (!formValues.age) newErrors.age = 'Age is required.';
    if (!formValues.acceptTerms) newErrors.acceptTerms = 'You must accept the terms.';
    if (!formValues.gender) newErrors.gender = 'Gender is required.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (validateForm()) {
      alert('Form Submitted');
    }
  };

  return (
    <div className="form-container">
      <h1>Dynamic Input Form</h1>
      <form onSubmit={handleSubmit}>
        <DynamicInput
          config={{ type: 'text', label: 'Full Name', name: 'fullName', required: true }}
          value={formValues.fullName}
          onChange={handleInputChange}
          error={errors.fullName}
        />
        <DynamicInput
          config={{ type: 'email', label: 'Email', name: 'email', required: true }}
          value={formValues.email}
          onChange={handleInputChange}
          error={errors.email}
        />
        <DynamicInput
          config={{ type: 'number', label: 'Age', name: 'age', required: true }}
          value={formValues.age}
          onChange={handleInputChange}
          error={errors.age}
        />
        <DynamicInput
          config={{ type: 'checkbox', label: 'Accept Terms', name: 'acceptTerms', required: true }}
          value={formValues.acceptTerms}
          onChange={handleInputChange}
          error={errors.acceptTerms}
        />
        <DynamicInput
          config={{ type: 'dropdown', label: 'Gender', name: 'gender', options: ['Male', 'Female', 'Other'], required: true }}
          value={formValues.gender}
          onChange={handleInputChange}
          error={errors.gender}
        />
        <button type="submit" className="submit-btn">Submit</button>
      </form>
    </div>
  );
};

export default App;
