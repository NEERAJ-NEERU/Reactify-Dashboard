import React, { useState } from 'react';

export default function UserForm() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);

  const validate = () => {
    const temp = {};
    if (!formData.name.trim()) temp.name = 'Name is required';
    if (!/\S+@\S+\.\S+/.test(formData.email)) temp.email = 'Email is invalid';
    if (formData.password.trim().length < 6) temp.password = 'Password must be 6+ chars';
    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    alert('Form submitted ✅');
    setFormData({ name: '', email: '', password: '' });
    setErrors({});
  };

  return (
    <div className="panel">
      <h2>User Form ✍️</h2>
      <form onSubmit={submit} className="user-form">
        <div className="field">
          <label>Name</label>
          <input value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
          {errors.name && <small className="error">{errors.name}</small>}
        </div>

        <div className="field">
          <label>Email</label>
          <input value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
          {errors.email && <small className="error">{errors.email}</small>}
        </div>

        <div className="field">
          <label>Password</label>
          <div className="pw-row">
            <input type={showPass ? 'text' : 'password'} value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} />
            <button type="button" className="tiny" onClick={() => setShowPass(s => !s)}>{showPass ? 'Hide' : 'Show'}</button>
          </div>
          {errors.password && <small className="error">{errors.password}</small>}
        </div>

        <div className="actions">
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
}
