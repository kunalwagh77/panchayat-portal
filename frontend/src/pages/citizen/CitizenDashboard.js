import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function CitizenDashboard() {
  const { user } = useAuth();
  const { t } = useTranslation();
  const [complaints, setComplaints] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [taxes, setTaxes] = useState([]);

  useEffect(() => {
    api.get('/complaints/my').then((r) => setComplaints(r.data)).catch(() => {});
    api.get('/certificates/my').then((r) => setCertificates(r.data)).catch(() => {});
    api.get('/tax/my').then((r) => setTaxes(r.data)).catch(() => {});
  }, []);

  const pendingComplaints = complaints.filter((c) => c.status === 'PENDING').length;
  const pendingCerts = certificates.filter((c) => c.status === 'PENDING').length;
  const pendingTax = taxes.filter((t) => t.paymentStatus === 'PENDING').length;

  return (
    <div className="container section">
      <div className="page-header">
        <h1>{t('citizenDashboard.welcome')}, {user?.username} 👋</h1>
        <p>{t('citizenDashboard.overview')}</p>
      </div>

      <div className="grid grid-4">
        <div className="stat-card">
          <h3>{complaints.length}</h3>
          <p>{t('citizenDashboard.totalComplaints')} ({pendingComplaints} {t('citizenDashboard.pending')})</p>
        </div>
        <div className="stat-card">
          <h3>{certificates.length}</h3>
          <p>{t('citizenDashboard.certRequests')} ({pendingCerts} {t('citizenDashboard.pending')})</p>
        </div>
        <div className="stat-card">
          <h3>{taxes.length}</h3>
          <p>{t('citizenDashboard.taxRecords')} ({pendingTax} {t('citizenDashboard.pending')})</p>
        </div>
        <div className="stat-card">
          <h3>{user?.role}</h3>
          <p>{t('citizenDashboard.accountType')}</p>
        </div>
      </div>

      <div className="grid grid-3" style={{ marginTop: 30 }}>
        <Link to="/citizen/complaints" className="card feature-card">
          <div className="icon">📢</div>
          <h4>{t('citizenDashboard.fileComplaint')}</h4>
          <p>{t('citizenDashboard.fileComplaintDesc')}</p>
        </Link>
        <Link to="/citizen/certificates" className="card feature-card">
          <div className="icon">📄</div>
          <h4>{t('citizenDashboard.requestCert')}</h4>
          <p>{t('citizenDashboard.requestCertDesc')}</p>
        </Link>
        <Link to="/citizen/tax" className="card feature-card">
          <div className="icon">💰</div>
          <h4>{t('citizenDashboard.payTax')}</h4>
          <p>{t('citizenDashboard.payTaxDesc')}</p>
        </Link>
      </div>
    </div>
  );
}
