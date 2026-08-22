import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../services/api';

export default function NoticeBoard() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t, i18n } = useTranslation();
  const locale = i18n.language && i18n.language.startsWith('mr') ? 'mr-IN' : 'en-IN';

  useEffect(() => {
    api.get('/notices/public/all')
      .then((res) => setNotices(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container section">
      <div className="page-header">
        <h1>📌 {t('notices.title')}</h1>
        <p>{t('notices.subtitle')}</p>
      </div>

      {loading && <p>{t('notices.loading')}</p>}

      {!loading && notices.length === 0 && (
        <div className="empty-state">{t('notices.empty')}</div>
      )}

      {notices.map((n) => (
        <div className={`notice-item ${n.isImportant ? 'important' : ''}`} key={n.id}>
          <h4>{n.isImportant ? '⭐ ' : ''}{n.title}</h4>
          <p>{n.description}</p>
          <div className="meta">
            {t('notices.postedBy')} {n.postedBy?.fullName || t('notices.panchayatOffice')} {' '}
            {new Date(n.createdAt).toLocaleDateString(locale)}
            {n.validTill && ` • ${t('notices.validTill')} ${new Date(n.validTill).toLocaleDateString(locale)}`}
          </div>
        </div>
      ))}
    </div>
  );
}
