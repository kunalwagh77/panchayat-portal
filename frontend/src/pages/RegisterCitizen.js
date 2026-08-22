import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../services/api';

export default function RegisterCitizen() {
  const [form, setForm] = useState({
    fullName: '', username: '', email: '', password: '',
    phone: '', address: '', aadharNumber: '', villageName: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess(''); setLoading(true);
    try {
      await api.post('/auth/register/citizen', form);
      setSuccess(t('registerCitizen.success'));
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || t('registerCitizen.failure'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-box card" style={{ maxWidth: 480 }}>
        <h2>{t('registerCitizen.title')}</h2>
        <p className="subtitle">{t('registerCitizen.subtitle')}</p>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="grid grid-2">
            <div className="form-group">
              <label>{t('registerCitizen.fullName')}</label>
              <input name="fullName" className="form-control" onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>{t('registerCitizen.username')}</label>
              <input name="username" className="form-control" onChange={handleChange} required />
            </div>
          </div>
          <div className="form-group">
            <label>{t('registerCitizen.email')}</label>
            <input type="email" name="email" className="form-control" onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>{t('registerCitizen.password')}</label>
            <input type="password" name="password" className="form-control" onChange={handleChange} required />
          </div>
          <div className="grid grid-2">
            <div className="form-group">
              <label>{t('registerCitizen.phone')}</label>
              <input name="phone" className="form-control" onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>{t('registerCitizen.aadhar')}</label>
              <input name="aadharNumber" className="form-control" onChange={handleChange} />
            </div>
          </div>
          <div className="form-group">
            <label>{t('registerCitizen.village')}</label>
            <input name="villageName" className="form-control" onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>{t('registerCitizen.address')}</label>
            <input name="address" className="form-control" onChange={handleChange} />
          </div>
          <button className="btn btn-primary btn-block" disabled={loading}>
            {loading ? t('registerCitizen.submitting') : t('registerCitizen.submit')}
          </button>
        </form>
        <p className="auth-switch">{t('registerCitizen.haveAccount')} <Link to="/login">{t('registerCitizen.loginHere')}</Link></p>
      </div>
    </div>
  );
}
