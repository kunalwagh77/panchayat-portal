import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../services/api';

const statusBadge = (status) => {
  const map = { PENDING: 'badge-pending', PAID: 'badge-paid', FAILED: 'badge-failed' };
  return `badge ${map[status] || ''}`;
};

export default function CitizenTax() {
  const { t } = useTranslation();
  const [taxes, setTaxes] = useState([]);
  const [form, setForm] = useState({ taxType: 'PROPERTY', amount: '', financialYear: '2025-2026' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [payingId, setPayingId] = useState(null);

  const loadTaxes = () => {
    api.get('/tax/my').then((r) => setTaxes(r.data)).catch(() => {});
  };

  useEffect(() => { loadTaxes(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      await api.post('/tax', form);
      setMessage(t('tax.successCreate'));
      setForm({ taxType: 'PROPERTY', amount: '', financialYear: '2025-2026' });
      loadTaxes();
    } catch (err) {
      setMessage(t('tax.failureCreate'));
    } finally {
      setLoading(false);
    }
  };

  const handlePay = async (id) => {
    setPayingId(id);
    try {
      const res = await api.post(`/tax/${id}/pay`);
      setMessage(`${t('tax.paySuccess')} ${res.data.transactionId}`);
      loadTaxes();
    } catch (err) {
      setMessage(t('tax.payFailure'));
    } finally {
      setPayingId(null);
    }
  };

  return (
    <div className="container section">
      <div className="page-header">
        <h1>💰 {t('tax.title')}</h1>
        <p>{t('tax.subtitle')}</p>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1.4fr', gap: 24, alignItems: 'start' }}>
        <div className="card">
          <h3 style={{ marginBottom: 16 }}>{t('tax.addRecord')}</h3>
          {message && <div className="alert alert-success">{message}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>{t('tax.taxType')}</label>
              <select name="taxType" className="form-control" value={form.taxType} onChange={handleChange}>
                <option value="PROPERTY">{t('tax.typeProperty')}</option>
                <option value="WATER">{t('tax.typeWater')}</option>
                <option value="SANITATION">{t('tax.typeSanitation')}</option>
                <option value="OTHER">{t('tax.typeOther')}</option>
              </select>
            </div>
            <div className="form-group">
              <label>{t('tax.amount')}</label>
              <input type="number" name="amount" className="form-control" value={form.amount} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>{t('tax.financialYear')}</label>
              <input name="financialYear" className="form-control" value={form.financialYear} onChange={handleChange} required />
            </div>
            <button className="btn btn-primary btn-block" disabled={loading}>
              {loading ? t('tax.submitting') : t('tax.submit')}
            </button>
          </form>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: 16 }}>{t('tax.history')}</h3>
          {taxes.length === 0 && <div className="empty-state">{t('tax.empty')}</div>}
          {taxes.length > 0 && (
            <table>
              <thead>
                <tr><th>{t('tax.colType')}</th><th>{t('tax.colAmount')}</th><th>{t('tax.colYear')}</th><th>{t('tax.colStatus')}</th><th></th></tr>
              </thead>
              <tbody>
                {taxes.map((tx) => (
                  <tr key={tx.id}>
                    <td>{tx.taxType}</td>
                    <td>₹{tx.amount}</td>
                    <td>{tx.financialYear}</td>
                    <td><span className={statusBadge(tx.paymentStatus)}>{t(`status.${tx.paymentStatus}`)}</span></td>
                    <td>
                      {tx.paymentStatus === 'PENDING' && (
                        <button className="btn btn-primary btn-sm" onClick={() => handlePay(tx.id)} disabled={payingId === tx.id}>
                          {payingId === tx.id ? t('tax.paying') : t('tax.payNow')}
                        </button>
                      )}
                    </td>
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
