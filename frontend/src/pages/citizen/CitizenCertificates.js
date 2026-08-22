import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../services/api';

const statusBadge = (status) => {
  const map = { PENDING: 'badge-pending', APPROVED: 'badge-approved', ISSUED: 'badge-issued', REJECTED: 'badge-rejected' };
  return `badge ${map[status] || ''}`;
};

export default function CitizenCertificates() {
  const { t } = useTranslation();
  const [requests, setRequests] = useState([]);
  const [form, setForm] = useState({
    certificateType: 'BIRTH', applicantName: '', dateOfEvent: '',
    placeOfEvent: '', fatherOrSpouseName: '', motherName: ''
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const loadRequests = () => {
    api.get('/certificates/my').then((r) => setRequests(r.data)).catch(() => {});
  };

  useEffect(() => { loadRequests(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      await api.post('/certificates', form);
      setMessage(t('certificates.success'));
      setForm({ certificateType: 'BIRTH', applicantName: '', dateOfEvent: '', placeOfEvent: '', fatherOrSpouseName: '', motherName: '' });
      loadRequests();
    } catch (err) {
      setMessage(t('certificates.failure'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container section">
      <div className="page-header">
        <h1>📄 {t('certificates.title')}</h1>
        <p>{t('certificates.subtitle')}</p>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1.4fr', gap: 24, alignItems: 'start' }}>
        <div className="card">
          <h3 style={{ marginBottom: 16 }}>{t('certificates.newRequest')}</h3>
          {message && <div className="alert alert-success">{message}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>{t('certificates.certType')}</label>
              <select name="certificateType" className="form-control" value={form.certificateType} onChange={handleChange}>
                <option value="BIRTH">{t('certificates.typeBirth')}</option>
                <option value="DEATH">{t('certificates.typeDeath')}</option>
              </select>
            </div>
            <div className="form-group">
              <label>{t('certificates.applicantName')}</label>
              <input name="applicantName" className="form-control" value={form.applicantName} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>{t('certificates.dateOfEvent')}</label>
              <input type="date" name="dateOfEvent" className="form-control" value={form.dateOfEvent} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>{t('certificates.placeOfEvent')}</label>
              <input name="placeOfEvent" className="form-control" value={form.placeOfEvent} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>{t('certificates.fatherSpouseName')}</label>
              <input name="fatherOrSpouseName" className="form-control" value={form.fatherOrSpouseName} onChange={handleChange} />
            </div>
            {form.certificateType === 'BIRTH' && (
              <div className="form-group">
                <label>{t('certificates.motherName')}</label>
                <input name="motherName" className="form-control" value={form.motherName} onChange={handleChange} />
              </div>
            )}
            <button className="btn btn-primary btn-block" disabled={loading}>
              {loading ? t('certificates.submitting') : t('certificates.submit')}
            </button>
          </form>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: 16 }}>{t('certificates.history')}</h3>
          {requests.length === 0 && <div className="empty-state">{t('certificates.empty')}</div>}
          {requests.length > 0 && (
            <table>
              <thead>
                <tr><th>{t('certificates.colType')}</th><th>{t('certificates.colApplicant')}</th><th>{t('certificates.colStatus')}</th><th>{t('certificates.colCertNo')}</th></tr>
              </thead>
              <tbody>
                {requests.map((r) => (
                  <tr key={r.id}>
                    <td>{r.certificateType === 'BIRTH' ? t('certificates.typeBirth') : t('certificates.typeDeath')}</td>
                    <td>{r.applicantName}</td>
                    <td><span className={statusBadge(r.status)}>{t(`status.${r.status}`)}</span></td>
                    <td>{r.certificateNumber || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
