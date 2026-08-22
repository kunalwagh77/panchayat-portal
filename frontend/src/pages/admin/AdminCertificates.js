import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../services/api';

const statusOptions = ['PENDING', 'APPROVED', 'REJECTED', 'ISSUED'];
const statusBadge = (status) => {
  const map = { PENDING: 'badge-pending', APPROVED: 'badge-approved', ISSUED: 'badge-issued', REJECTED: 'badge-rejected' };
  return `badge ${map[status] || ''}`;
};

export default function AdminCertificates() {
  const { t } = useTranslation();
  const [requests, setRequests] = useState([]);
  const [updatingId, setUpdatingId] = useState(null);

  const load = () => api.get('/certificates').then((r) => setRequests(r.data)).catch(() => {});

  useEffect(() => { load(); }, []);

  const handleStatusChange = async (id, status) => {
    setUpdatingId(id);
    try {
      await api.put(`/certificates/${id}/status`, null, { params: { status } });
      load();
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="container section">
      <div className="page-header">
        <h1>📄 {t('adminCertificates.title')}</h1>
        <p>{t('adminCertificates.subtitle')}</p>
      </div>

      <div className="card">
        {requests.length === 0 && <div className="empty-state">{t('adminCertificates.empty')}</div>}
        {requests.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>{t('adminCertificates.colCitizen')}</th>
                <th>{t('adminCertificates.colType')}</th>
                <th>{t('adminCertificates.colApplicant')}</th>
                <th>{t('adminCertificates.colDate')}</th>
                <th>{t('adminCertificates.colStatus')}</th>
                <th>{t('adminCertificates.colCertNo')}</th>
                <th>{t('adminCertificates.colUpdate')}</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((r) => (
                <tr key={r.id}>
                  <td>{r.citizen?.fullName}</td>
                  <td>{r.certificateType}</td>
                  <td>{r.applicantName}</td>
                  <td>{r.dateOfEvent}</td>
                  <td><span className={statusBadge(r.status)}>{t(`status.${r.status}`)}</span></td>
                  <td>{r.certificateNumber || '-'}</td>
                  <td>
                    <select
                      className="form-control"
                      style={{ width: 150 }}
                      value={r.status}
                      disabled={updatingId === r.id}
                      onChange={(e) => handleStatusChange(r.id, e.target.value)}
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
