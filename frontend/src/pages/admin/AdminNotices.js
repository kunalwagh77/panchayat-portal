import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../services/api';

export default function AdminNotices() {
  const { t, i18n } = useTranslation();
  const locale = i18n.language && i18n.language.startsWith('mr') ? 'mr-IN' : 'en-IN';
  const [notices, setNotices] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', isImportant: false, validTill: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const load = () => api.get('/notices/public/all').then((r) => setNotices(r.data)).catch(() => {});

  useEffect(() => { load(); }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      await api.post('/notices', form);
      setMessage(t('adminNotices.success'));
      setForm({ title: '', description: '', isImportant: false, validTill: '' });
      load();
    } catch (err) {
      setMessage(t('adminNotices.failure'));
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(t('adminNotices.confirmDelete'))) return;
    await api.delete(`/notices/${id}`);
    load();
  };

  return (
    <div className="container section">
      <div className="page-header">
        <h1>📌 {t('adminNotices.title')}</h1>
        <p>{t('adminNotices.subtitle')}</p>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1.4fr', gap: 24, alignItems: 'start' }}>
        <div className="card">
          <h3 style={{ marginBottom: 16 }}>{t('adminNotices.postNew')}</h3>
          {message && <div className="alert alert-success">{message}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>{t('adminNotices.title2')}</label>
              <input name="title" className="form-control" value={form.title} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>{t('adminNotices.description')}</label>
              <textarea name="description" className="form-control" rows="4"
                value={form.description} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>{t('adminNotices.validTill')}</label>
              <input type="date" name="validTill" className="form-control" value={form.validTill} onChange={handleChange} />
            </div>
            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input type="checkbox" name="isImportant" checked={form.isImportant} onChange={handleChange} id="imp" />
              <label htmlFor="imp" style={{ margin: 0 }}>{t('adminNotices.markImportant')}</label>
            </div>
            <button className="btn btn-primary btn-block" disabled={loading}>
              {loading ? t('adminNotices.submitting') : t('adminNotices.submit')}
            </button>
          </form>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: 16 }}>{t('adminNotices.posted')}</h3>
          {notices.length === 0 && <div className="empty-state">{t('adminNotices.empty')}</div>}
          {notices.map((n) => (
            <div className={`notice-item ${n.isImportant ? 'important' : ''}`} key={n.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h4>{n.isImportant ? '⭐ ' : ''}{n.title}</h4>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(n.id)}>{t('adminNotices.delete')}</button>
              </div>
              <p>{n.description}</p>
              <div className="meta">
                {t('adminNotices.postedOn')} {new Date(n.createdAt).toLocaleDateString(locale)}
                {n.validTill && ` • ${t('adminNotices.validTillLabel')} ${new Date(n.validTill).toLocaleDateString(locale)}`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
