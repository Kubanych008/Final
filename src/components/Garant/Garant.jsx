import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import img1 from '../../assets/reactangle.png';
import img2 from '../../assets/Rectangle 172.png';
import InterF from '../interfeis/InterF';
import Contact from '../contact/Contact';
import Logo from '../Logo/Logo';

const WarrantyPage = () => {
  const { t } = useTranslation();
  const [selectedBrand, setSelectedBrand] = useState(null);

  const brandWarranties = t('warranty.brands', { returnObjects: true });
  const warrantyRequirements = t('warranty.requirements', { returnObjects: true });
  const nonWarrantyConditions = t('warranty.nonWarrantyConditions', { returnObjects: true });
  const introTexts = t('warranty.intro', { returnObjects: true });

  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh' }}>
      <InterF />
      {/* Header Section */}
      <div
        style={{
          position: 'relative',
          height: '300px',
          backgroundImage: `url(${img1})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white'
        }}
      >
        <div style={{ textAlign: 'center', zIndex: 2 }}>
          <div style={{ fontSize: '14px', marginBottom: '10px', opacity: '0.8', marginRight: 1050 }}>
            {t('warranty.breadcrumb.home')} / <span style={{ color: 'orange' }}>{t('warranty.breadcrumb.active')}</span>
          </div>
          <h1 style={{
            fontSize: '48px',
            fontWeight: 'bold',
            margin: '0',
            letterSpacing: '3px',
            marginRight: 900
          }}>
            {t('warranty.title')}
          </h1>
        </div>
      </div>

      {/* Content Container */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 20px' }}>
        {/* Introduction Text */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '40px',
          marginBottom: '60px'
        }}>
          {introTexts.map((text, index) => (
            <div key={index}>
              <p style={{
                fontSize: '16px',
                lineHeight: '1.7',
                color: '#666666',
                margin: '0'
              }}>
                {text}
              </p>
            </div>
          ))}
        </div>

        {/* Brand Warranties Section */}
        <div style={{ marginBottom: '80px' }}>
          <h2 style={{
            fontSize: '24px',
            fontWeight: 'bold',
            marginBottom: '40px',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            color: '#333333'
          }}>
            {t('warranty.brandWarrantiesTitle')}
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '2px',
            backgroundColor: '#f8f9fa',
            border: '1px solid #e9ecef',
            borderRadius: '8px',
            overflow: 'hidden'
          }}>
            {brandWarranties.map((item, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '15px 20px',
                  backgroundColor: selectedBrand === index ? '#fed7aa' : '#ffffff',
                  borderBottom: '1px solid #f1f3f4',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease'
                }}
                onMouseEnter={() => setSelectedBrand(index)}
                onMouseLeave={() => setSelectedBrand(null)}
              >
                <span style={{
                  fontWeight: '500',
                  fontSize: '16px',
                  color: '#333333'
                }}>
                  {item.brand}
                </span>
                <span style={{
                  fontSize: '14px',
                  color: '#666666',
                  textAlign: 'right',
                  maxWidth: '60%'
                }}>
                  {item.warranty}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Warranty Requirements */}
        <div style={{ marginBottom: '60px' }}>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '600',
            marginBottom: '25px',
            color: '#333333'
          }}>
            {t('warranty.requirementsTitle')}
          </h3>

          <div style={{ paddingLeft: '0' }}>
            {warrantyRequirements.map((requirement, index) => (
              <div key={index} style={{
                display: 'flex',
                alignItems: 'flex-start',
                marginBottom: '15px'
              }}>
                <div style={{
                  width: '6px',
                  height: '6px',
                  backgroundColor: '#ff5900',
                  borderRadius: '50%',
                  marginTop: '8px',
                  marginRight: '15px',
                  flexShrink: 0
                }}></div>
                <p style={{
                  fontSize: '15px',
                  lineHeight: '1.6',
                  color: '#666666',
                  margin: '0'
                }}>
                  {requirement}
                </p>
              </div>
            ))}
          </div>

          <p style={{
            fontSize: '15px',
            lineHeight: '1.7',
            color: '#666666',
            marginTop: '25px',
            padding: '20px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            border: '1px solid #e9ecef'
          }}>
            {t('warranty.note')}
          </p>
        </div>

        {/* Non-Warranty Conditions */}
        <div style={{ marginBottom: '60px' }}>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '600',
            marginBottom: '25px',
            color: '#333333'
          }}>
            {t('warranty.nonWarrantyTitle').replace('НЕ', <span style={{ color: '#ff5900' }}>НЕ</span>)}
          </h3>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '40px',
            alignItems: 'start'
          }}>
            <div style={{
              backgroundColor: '#ff5900',
              color: 'white',
              padding: '30px',
              borderRadius: '8px'
            }}>
              {nonWarrantyConditions.map((condition, index) => (
                <div key={index} style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  marginBottom: index < nonWarrantyConditions.length - 1 ? '15px' : '0'
                }}>
                  <span style={{ marginRight: '10px', fontSize: '16px' }}>•</span>
                  <span style={{ fontSize: '14px', lineHeight: '1.5' }}>
                    {condition}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ position: 'relative' }}>
              <img
                src={img2}
                alt={t('warranty.title')}
                style={{
                  width: '100%',
                  height: '420px',
                  objectFit: 'cover',
                  borderRadius: '8px'
                }}
              />
            </div>
          </div>

          <p style={{
            fontSize: '15px',
            lineHeight: '1.7',
            color: '#666666',
            marginTop: '30px'
          }}>
            {t('warranty.footerNote')}
          </p>
        </div>
      </div>
      <Logo />
      <Contact />
    </div>
  );
};

export default WarrantyPage;
