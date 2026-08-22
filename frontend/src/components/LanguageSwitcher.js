import React from 'react';
import { useTranslation } from 'react-i18next';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('appLanguage', lng);
  };

  const current = i18n.language && i18n.language.startsWith('mr') ? 'mr' : 'en';

  return (
    <div className="lang-switcher">
      <button
        className={current === 'en' ? 'lang-btn active' : 'lang-btn'}
        onClick={() => changeLanguage('en')}
      >
        EN
      </button>
      <span className="lang-divider">|</span>
      <button
        className={current === 'mr' ? 'lang-btn active' : 'lang-btn'}
        onClick={() => changeLanguage('mr')}
      >
        मराठी
      </button>
    </div>
  );
}
