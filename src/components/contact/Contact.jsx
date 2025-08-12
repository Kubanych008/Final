import React, { useState } from 'react';
import img from '../../assets/человек.png';
import { X, Check } from 'lucide-react';
import './Contact.css';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [isChecked, setIsChecked] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleSubscribe = () => {
    if (!email) {
      alert(t('footer.modal.pleaseEnterEmail'));
      return;
    }
    if (!isChecked) {
      alert(t('footer.modal.pleaseConfirmConsent'));
      return;
    }

    setEmail('');
    setIsChecked(false);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <footer className="footer">
      <div className="newsletter-section">
        <div className="newsletter-content">
          <div className="newsletter-left">
            <h2>{t('footer.subscribeTitle')}</h2>
            <div className="newsletter-form">
              <input
                type="email"
                placeholder={t('footer.emailPlaceholder')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="email-input"
              />
              <button
                className="subscribe-btn"
                onClick={handleSubscribe}
                disabled={!email || !isChecked}
              >
                {t('footer.subscribeButton')}
              </button>
            </div>
            <div className="checkbox-container">
              <input
                type="checkbox"
                id="privacy"
                checked={isChecked}
                onChange={(e) => setIsChecked(e.target.checked)}
              />
              <label htmlFor="privacy">{t('footer.consentText')}</label>
            </div>
          </div>
          <div className="newsletter-image">
            <div className="biker-silhouette">
              <img src={img} alt={t('footer.imageAlt')} />
            </div>
          </div>
        </div>
      </div>

      <div className="footer-content">
        <div className="footer-grid">
          <div className="footer-column company-info">
            <div className="logo">WB</div>
            <p>{t('footer.companyDescription')}</p>
          </div>

          <div className="footer-column">
            <h3>{t('footer.catalog')}</h3>
            <ul>
              {t('footer.catalogItems', { returnObjects: true }).map((item, i) => (
                <li key={i}><a href="#">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h3>{t('footer.forCustomers')}</h3>
            <ul>
              {t('footer.customerItems', { returnObjects: true }).map((item, i) => (
                <li key={i}><a href="#">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h3>{t('footer.contacts')}</h3>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <div>
                <div>{t('footer.phone1')}</div>
                <div>{t('footer.phone2')}</div>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <div>{t('footer.address')}</div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">✉</span>
              <div>{t('footer.email')}</div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t('footer.copyright')}</span>
          <span>{t('footer.userAgreement')}</span>
        </div>
      </div>

      {showModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999
          }}
          onClick={closeModal}
        >
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '32px',
              maxWidth: '400px',
              width: '90%',
              margin: '20px',
              position: 'relative',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              textAlign: 'center'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'none',
                border: 'none',
                color: '#9CA3AF',
                cursor: 'pointer',
                padding: '4px',
                borderRadius: '4px',
                transition: 'color 0.2s'
              }}
              onMouseEnter={(e) => (e.target.style.color = '#6B7280')}
              onMouseLeave={(e) => (e.target.style.color = '#9CA3AF')}
            >
              <X size={24} />
            </button>

            <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'center' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  backgroundColor: '#F97316',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Check size={32} color="white" strokeWidth={3} />
              </div>
            </div>

            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#111827', margin: '0 0 8px 0' }}>
              {t('footer.modal.thankYou')}
            </h2>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#111827', margin: '0' }}>
              {t('footer.modal.subscription')}
            </h2>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;
