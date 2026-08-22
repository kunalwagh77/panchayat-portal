import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../services/api';

const statusOptions = ['PENDING', 'IN_PROGRESS', 'RESOLVED', 'REJECTED'];
const statusBadge = (status) => {
  const map = { PENDING: 'badge-pending', IN_PROGRESS: 'badge-progress', RESOLVED: 'badge-resolved', REJECTED: 'badge-rejected' };
  return `badge ${map[status] || ''}`;
};

export default function AdminComplaints() {
  const { t } = useTranslation();
  const [complaints, setComplaints] = useState([]);
  const [updatingId, setUpdatingId] = useState(null);

  const load = () => api.get('/complaints').then((r) => setComplaints(r.data)).catch(() => {});

  useEffect(() => { load(); }, []);

  const handleStatusChange = async (id, status) => {
    setUpdatingId(id);
    try {
      await api.put(`/complaints/${id}/status`, null, { params: { status } });
      load();
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="container section">
      <div className="page-header">
        <h1>📢 {t('adminComplaints.title')}</h1>
        <p>{t('adminComplaints.subtitle')}</p>
      </div>

      <div className="card">
        {complaints.length === 0 && <div className="empty-state">{t('adminComplaints.empty')}</div>}
        {complaints.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>{t('adminComplaints.colCitizen')}</th>
                <th>{t('adminComplaints.colTitle')}</th>
                <th>{t('adminComplaints.colCategory')}</th>
                <th>{t('adminComplaints.colStatus')}</th>
                <th>{t('adminComplaints.colUpdate')}</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((c) => (
                <tr key={c.id}>
                  <td>{c.citizen?.fullName}</td>
                  <td>{c.title}</td>
                  <td>{c.category}</td>
                  <td><span className={statusBadge(c.status)}>{t(`status.${c.status}`)}</span></td>
                  <td>
                    <select
                      className="form-control"
                      style={{ width: 160 }}
                      value={c.status}
                      disabled={updatingId === c.id}
                      onChange={(e) => handleStatusChange(c.id, e.target.value)}
                    >
                      {statusOptions.map((s) => <option key={s} value={s}>{t(`status.${s}`)}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
