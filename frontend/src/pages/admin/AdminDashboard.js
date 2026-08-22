import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../services/api';

export default function AdminDashboard() {
  const { t } = useTranslation();
  const [stats, setStats] = useState(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    api.get('/admin/dashboard').then((r) => setStats(r.data)).catch(() => {});
  }, []);

  const downloadReport = async () => {
    setDownloading(true);
    try {
      const res = await api.get('/reports/summary', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'panchayat_summary_report.pdf');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert(t('adminDashboard.reportFailure'));
    } finally {
      setDownloading(false);
    }
  };

  if (!stats) return <div className="container section"><p>{t('adminDashboard.loading')}</p></div>;

  return (
    <div className="container section">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>📊 {t('adminDashboard.title')}</h1>
          <p>{t('adminDashboard.subtitle')}</p>
        </div>
        <button className="btn btn-primary" onClick={downloadReport} disabled={downloading}>
          {downloading ? t('adminDashboard.generating') : `⬇ ${t('adminDashboard.downloadReport')}`}
        </button>
      </div>

      <div className="grid grid-4">
        <div className="stat-card">
          <h3>{stats.totalCitizens}</h3>
          <p>{t('adminDashboard.registeredCitizens')}</p>
        </div>
        <div className="stat-card">
          <h3>{stats.totalComplaints}</h3>
          <p>{t('adminDashboard.totalComplaints')} ({stats.pendingComplaints} {t('adminDashboard.pending')})</p>
        </div>
        <div className="stat-card">
          <h3>{stats.totalCertificateRequests}</h3>
          <p>{t('adminDashboard.certRequests')} ({stats.pendingCertificateRequests} {t('adminDashboard.pending')})</p>
        </div>
        <div className="stat-card">
          <h3>₹{stats.totalTaxCollected}</h3>
          <p>{t('adminDashboard.totalTaxCollected')}</p>
        </div>
      </div>

      <div className="grid grid-4" style={{ marginTop: 20 }}>
        <div className="stat-card">
          <h3>{stats.resolvedComplaints}</h3>
          <p>{t('adminDashboard.resolvedComplaints')}</p>
        </div>
        <div className="stat-card">
          <h3>{stats.totalNotices}</h3>
          <p>{t('adminDashboard.noticesPosted')}</p>
        </div>
      </div>
    </div>
  );
}
