import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="navbar-brand">🏛️ {t('nav.brand')}</Link>
        <div className="navbar-links">
          <Link to="/notices">{t('nav.noticeBoard')}</Link>
          {!user && <Link to="/login">{t('nav.login')}</Link>}
          {!user && <Link to="/register">{t('nav.register')}</Link>}

          {user && user.role === 'CITIZEN' && (
            <>
              <Link to="/citizen/dashboard">{t('nav.dashboard')}</Link>
              <Link to="/citizen/complaints">{t('nav.complaints')}</Link>
              <Link to="/citizen/certificates">{t('nav.certificates')}</Link>
              <Link to="/citizen/tax">{t('nav.taxPayment')}</Link>
            </>
          )}

          {user && (user.role === 'ADMIN' || user.role === 'SARPANCH' || user.role === 'STAFF') && (
            <>
              <Link to="/admin/dashboard">{t('nav.adminDashboard')}</Link>
              <Link to="/admin/complaints">{t('nav.complaints')}</Link>
              <Link to="/admin/certificates">{t('nav.certificates')}</Link>
              <Link to="/admin/notices">{t('nav.manageNotices')}</Link>
            </>
          )}

          {user && (
            <button className="logout-btn" onClick={handleLogout}>
              {t('nav.logout')} ({user.username})
            </button>
          )}

          <LanguageSwitcher />
        </div>
      </div>
    </nav>
  );
}
