import React from 'react';
import { useTranslation } from 'react-i18next';
import img1 from '../../assets/Rectangle 148.png';

const AdvantagesSection = () => {
  const { t } = useTranslation();

  const advantages = t('advantages.list', { returnObjects: true });

  const sectionStyle = {
    backgroundColor: '#f5f5f5',
    padding: '64px 16px',
    fontFamily: 'Arial, sans-serif',
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
  };

  const titleStyle = {
    fontSize: '36px',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '48px',
    color: '#374151',
    textTransform: 'uppercase',
  };

  const contentStyle = {
    display: 'flex',
    gap: '32px',
    alignItems: 'stretch',
    flexWrap: 'wrap',
  };

  const imageContainerStyle = {
    flex: '1 1 400px',
    minWidth: '300px',
  };

  const imagePlaceholderStyle = {
    backgroundColor: '#000',
    borderRadius: '8px',
    height: '100%',
    minHeight: '352px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
  };

  const gridContainerStyle = {
    flex: '1 1 400px',
    minWidth: '300px',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '16px',
  };

  const cardStyle = {
    backgroundColor: '#f97316',
    padding: '24px',
    borderRadius: '8px',
    color: 'white',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    transform: 'scale(1)',
    position: 'relative',
    overflow: 'hidden',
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
    fontSize: '14px',
    lineHeight: '1.5',
    opacity: '0.9',
    marginBottom: '16px',
    transition: 'opacity 0.3s ease',
  };

  const buttonStyle = {
    backgroundColor: 'white',
    color: '#f97316',
    padding: '8px 16px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer',
    opacity: '0',
    transform: 'translateY(8px)',
    transition: 'all 0.3s ease',
  };

  const handleCardMouseEnter = (e) => {
    const card = e.currentTarget;
    const button = card.querySelector('.card-button');
    const title = card.querySelector('.card-title');

    card.style.backgroundColor = '#ea580c';
    card.style.transform = 'scale(1.05)';
    card.style.boxShadow = '0 20px 25px rgba(0, 0, 0, 0.25)';

    if (button) {
      button.style.opacity = '1';
      button.style.transform = 'translateY(0)';
    }

    if (title) {
      title.style.color = '#fef3c7';
    }
  };

  const handleCardMouseLeave = (e) => {
    const card = e.currentTarget;
    const button = card.querySelector('.card-button');
    const title = card.querySelector('.card-title');

    card.style.backgroundColor = '#f97316';
    card.style.transform = 'scale(1)';
    card.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';

    if (button) {
      button.style.opacity = '0';
      button.style.transform = 'translateY(8px)';
    }

    if (title) {
      title.style.color = 'white';
    }
  };

  const handleButtonMouseEnter = (e) => {
    e.target.style.backgroundColor = '#fef3c7';
  };

  const handleButtonMouseLeave = (e) => {
    e.target.style.backgroundColor = 'white';
  };

  // ✅ ВОТ ЭТОЙ СТРОКИ НЕ ХВАТАЛО РАНЬШЕ
  const mediaQueryStyle = `
    @media (max-width: 768px) {
      .advantages-content {
        flex-direction: column !important;
      }
      .advantages-grid {
        grid-template-columns: 1fr !important;
      }
      .advantages-title {
        font-size: 28px !important;
      }
    }
  `;

  return (
    <>
      <style>{mediaQueryStyle}</style>
      <div style={sectionStyle}>
        <div style={containerStyle}>
          <h2 className="advantages-title" style={titleStyle}>
            {t('advantages.title').toUpperCase()}
          </h2>

          <div className="advantages-content" style={contentStyle}>
            <div style={imageContainerStyle}>
              <div style={imagePlaceholderStyle}>
                <div style={{ textAlign: 'center' }}>
                  <p style={{ color: '#9ca3af' }}>
                    <img src={img1} alt="Advantage" />
                  </p>
                </div>
              </div>
            </div>

            <div style={gridContainerStyle}>
              <div className="advantages-grid" style={gridStyle}>
                {advantages.map((advantage, index) => (
                  <div
                    key={index}
                    style={cardStyle}
                    onMouseEnter={handleCardMouseEnter}
                    onMouseLeave={handleCardMouseLeave}
                  >
                    <h3 className="card-title" style={cardTitleStyle}>
                      {advantage.title}
                    </h3>
                    <p style={cardDescStyle}>{advantage.description}</p>
                    <button
                      className="card-button"
                      style={buttonStyle}
                      onMouseEnter={handleButtonMouseEnter}
                      onMouseLeave={handleButtonMouseLeave}
                    >
                      <a href="https://velo.kg/dostavka-oplata/">{t('advantages.button')}</a>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdvantagesSection;
