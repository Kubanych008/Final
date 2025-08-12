import React from 'react';
import { useTranslation } from 'react-i18next';
import InterF from '../Interfeis/InterF';
import Contact from '../contact/Contact';
import Logo from '../Logo/Logo'

const UserAgreement = () => {
  const { t } = useTranslation();

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#ffffff', 
      color: '#333333',
      fontFamily: 'Arial, sans-serif',
      lineHeight: '1.6'
    }}>
      <InterF/>
      {/* Header */}
      <div style={{ 
        backgroundColor: '#f8f9fa', 
        padding: '20px 0',
        borderBottom: '1px solid #e9ecef'
      }}>
        <div style={{ 
          maxWidth: '800px', 
          margin: '0 auto', 
          padding: '0 20px' 
        }}>
          <h1 style={{
            fontSize: 14, marginBottom: 50, marginTop: 50,
          }}>
            {t('breadcrumbs.home')} / <span style={{color: 'orange'}}>{t('breadcrumbs.userAgreement')}</span>
          </h1>
          <h1 style={{ 
            textAlign: 'center', 
            fontSize: '44px', 
            fontWeight: 'bold',
            margin: '0',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            marginRight: 1009
          }}>
            {t('userAgreement.title')}
          </h1>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px' }}>
        
        {/* Introduction */}
        <div style={{ marginBottom: '30px' }}>
          <p style={{ fontSize: '16px', color: '#666666', marginBottom: '20px' }}>
            {t('userAgreement.intro')}
          </p>
        </div>

        {/* Sections 1-7 */}
      
        {[1, 2, 3, 4, 5, 6, 7].map(sectionNumber => (
  <div key={sectionNumber} style={{ marginBottom: '30px' }}>
    <h2 style={{ 
      fontSize: '18px', 
      fontWeight: 'bold',
      marginBottom: '15px',
      color: '#333333'
    }}>
      {t(`userAgreement.section${sectionNumber}.title`)}
    </h2>
    <ul style={{ paddingLeft: '20px', marginBottom: '15px' }}>
      {t(`userAgreement.section${sectionNumber}.items`, { returnObjects: true }).map((item, index) => (
        <li key={index} style={{ marginBottom: '8px' }}>{item}</li>
      ))}
    </ul>
  </div>
))}

      </div>

      <Logo/>
      <Contact/>
    </div>
  );
};

export default UserAgreement;
