import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../services/api';

const categories = ['WATER', 'ROAD', 'ELECTRICITY', 'SANITATION', 'STREETLIGHT', 'OTHER'];
const categoryKeyMap = {
  WATER: 'catWater', ROAD: 'catRoad', ELECTRICITY: 'catElectricity',
  SANITATION: 'catSanitation', STREETLIGHT: 'catStreetlight', OTHER: 'catOther'
};

const statusBadge = (status) => {
  const map = { PENDING: 'badge-pending', IN_PROGRESS: 'badge-progress', RESOLVED: 'badge-resolved', REJECTED: 'badge-rejected' };
  return `badge ${map[status] || ''}`;
};

export default function CitizenComplaints() {
  const { t, i18n } = useTranslation();
  const locale = i18n.language && i18n.language.startsWith('mr') ? 'mr-IN' : 'en-IN';
  const [complaints, setComplaints] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', category: 'WATER' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const loadComplaints = () => {
    api.get('/complaints/my').then((r) => setComplaints(r.data)).catch(() => {});
  };

  useEffect(() => { loadComplaints(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      await api.post('/complaints', form);
      setMessage(t('complaints.success'));
      setForm({ title: '', description: '', category: 'WATER' });
      loadComplaints();
    } catch (err) {
      setMessage(t('complaints.failure'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container section">
      <div className="page-header">
        <h1>📢 {t('complaints.myComplaints')}</h1>
        <p>{t('complaints.subtitle')}</p>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1.4fr', gap: 24, alignItems: 'start' }}>
        <div className="card">
          <h3 style={{ marginBottom: 16 }}>{t('complaints.fileNew')}</h3>
          {message && <div className="alert alert-success">{message}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>{t('complaints.title')}</label>
              <input name="title" className="form-control" value={form.title} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>{t('complaints.category')}</label>
              <select name="category" className="form-control" value={form.category} onChange={handleChange}>
                {categories.map((c) => <option key={c} value={c}>{t(`complaints.${categoryKeyMap[c]}`)}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>{t('complaints.description')}</label>
              <textarea name="description" className="form-control" rows="4"
                value={form.description} onChange={handleChange} required />
            </div>
            <button className="btn btn-primary btn-block" disabled={loading}>
              {loading ? t('complaints.submitting') : t('complaints.submit')}
            </button>
          </form>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: 16 }}>{t('complaints.history')}</h3>
          {complaints.length === 0 && <div className="empty-state">{t('complaints.empty')}</div>}
          {complaints.length > 0 && (
            <table>
              <thead>
                <tr><th>{t('complaints.colTitle')}</th><th>{t('complaints.colCategory')}</th><th>{t('complaints.colStatus')}</th><th>{t('complaints.colDate')}</th></tr>
              </thead>
              <tbody>
                {complaints.map((c) => (
                  <tr key={c.id}>
                    <td>{c.title}</td>
                    <td>{t(`complaints.${categoryKeyMap[c.category]}`)}</td>
                    <td><span className={statusBadge(c.status)}>{t(`status.${c.status}`)}</span></td>
                    <td>{new Date(c.createdAt).toLocaleDateString(locale)}</td>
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
