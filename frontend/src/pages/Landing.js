import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Landing() {
  const { t } = useTranslation();

  const features = [
    { icon: '👤', title: t('landing.featureSarpanchTitle'), desc: t('landing.featureSarpanchDesc') },
    { icon: '📝', title: t('landing.featureRegTitle'), desc: t('landing.featureRegDesc') },
    { icon: '📢', title: t('landing.featureComplaintTitle'), desc: t('landing.featureComplaintDesc') },
    { icon: '📄', title: t('landing.featureCertTitle'), desc: t('landing.featureCertDesc') },
    { icon: '💰', title: t('landing.featureTaxTitle'), desc: t('landing.featureTaxDesc') },
    { icon: '📌', title: t('landing.featureNoticeTitle'), desc: t('landing.featureNoticeDesc') },
    { icon: '📱', title: t('landing.featureSmsTitle'), desc: t('landing.featureSmsDesc') },
    { icon: '📊', title: t('landing.featureDashTitle'), desc: t('landing.featureDashDesc') },
  ];

  return (
    <div>
      <section className="hero">
        <div className="container">
          <h1>{t('landing.title')}</h1>
          <p>{t('landing.subtitle')}</p>
          <div className="hero-buttons">
            <Link to="/register" className="btn btn-primary">{t('landing.registerBtn')}</Link>
            <Link to="/login" className="btn btn-outline" style={{ background: '#fff' }}>{t('landing.loginBtn')}</Link>
          </div>
        </div>
      </section>

      <section className="feature-grid container">
        <h2 style={{ textAlign: 'center', marginBottom: 10, color: 'var(--primary-dark)' }}>
          {t('landing.featuresTitle')}
        </h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: 30 }}>
          {t('landing.featuresSubtitle')}
        </p>
        <div className="grid grid-4">
          {features.map((f, i) => (
            <div className="card feature-card" key={i}>
              <div className="icon">{f.icon}</div>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
