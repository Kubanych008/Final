import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import img1 from '../../assets/pic.png'; // твоя картинка

const MountainBikesSection = () => {
  const { t } = useTranslation();

  const sectionStyle = {
    backgroundColor: '#ffffff',
    padding: '64px 16px',
    fontFamily: 'Arial, sans-serif',
    color: '#000',
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    gap: '40px',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
  };

  const leftContainerStyle = {
    flex: '1 1 500px',
    minWidth: '300px',
  };

  const rightContainerStyle = {
    flex: '1 1 400px',
    minWidth: '300px',
    textAlign: 'center',
  };

  const headingStyle = {
    fontSize: '36px',
    fontWeight: 'bold',
    marginBottom: '48px',
    textTransform: 'uppercase',
    lineHeight: '1.1',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '16px',
  };

  const cardStyle = {
    backgroundColor: '#2d2d2d',
    padding: '20px',
    borderRadius: '8px',
    color: 'white',
    cursor: 'pointer',
    minHeight: '120px',
    display: 'flex',
    flexDirection: 'column',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease',
  };

  const cardTitleStyle = {
    fontWeight: 'bold',
    fontSize: '14px',
    textTransform: 'uppercase',
    marginBottom: '12px',
    letterSpacing: '0.05em',
    transition: 'color 0.3s ease',
  };

  const cardDescStyle = {
    fontSize: '12px',
    lineHeight: '1.4',
    opacity: '0.8',
    flex: '1',
    transition: 'opacity 0.3s ease',
  };

  const imageStyle = {
    maxWidth: '100%',
    borderRadius: '8px',
    objectFit: 'cover',
  };

  const descriptionStyle = {
    marginTop: '24px',
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#444',
    textAlign: 'justify',
  };

  const buttonStyle = {
    marginTop: '24px',
    backgroundColor: '#ff6b35',
    color: 'white',
    padding: '12px 24px',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer',
    textTransform: 'uppercase',
    transition: 'background-color 0.3s ease',
  };

  const mediaQueryStyle = `
    @media (max-width: 768px) {
      .container {
        flex-direction: column !important;
      }
      .grid {
        grid-template-columns: 1fr !important;
      }
      .heading {
        font-size: 28px !important;
      }
      .left, .right {
        min-width: 100% !important;
      }
    }
    .card:hover {
      background-color: #404040 !important;
      transform: scale(1.03) !important;
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.25) !important;
    }
    .card:hover .card-title {
      color: #ff6b35 !important;
    }
    .button:hover {
      background-color: #e55a2b !important;
    }
  `;

  const bikeFeatures = t('advantages.list', { returnObjects: true });

  return (
    <>
      <style>{mediaQueryStyle}</style>
      <section style={sectionStyle}>
        <div className="container" style={containerStyle}>
          <div className="left" style={leftContainerStyle }>
            <h2 className="heading" style={headingStyle}>{t('advantages.title')}</h2>
            <div className="grid" style={gridStyle}>
              {bikeFeatures.map((feature, idx) => (
                <div key={idx} className="card" style={cardStyle}>
                  <h3 className="card-title" style={cardTitleStyle}>{feature.title}</h3>
                  <p style={cardDescStyle}>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="right" style={rightContainerStyle}>
            <img src={img1} alt="Mountain bike" style={imageStyle} />
            <p style={descriptionStyle}>{t('mountainBikes.description')}</p>
            <Link to="/velosipedy" className="button" style={buttonStyle}>
  {t('mountainBikes.button')}
</Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default MountainBikesSection;
