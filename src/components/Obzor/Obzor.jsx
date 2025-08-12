import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import img1 from '../../assets/Frame 87 (6).png'
import img2 from '../../assets/Frame 87 (7).png'
import img3 from '../../assets/Frame 87 (8).png'
import img4 from '../../assets/Frame 87 (9).png'
const ReviewsSection = () => {
  const [selectedBike, setSelectedBike] = useState(null);

  const bikeReviews = [
    {
      id: 1,
      date: "24.01.2023",
      title: "Giant Talon 1 (29) городской внедорожный велосипед",
      image: img1, // Первое изображение велосипеда
      specs: {
        frame: "Алюминиевая рама ALUXX-Grade с геометрией для комфортной посадки",
        fork: "SR Suntour XCT 100mm с блокировкой хода",
        drivetrain: "Shimano Altus 2x8 скоростей (16 передач) с плавным переключением",
        brakes: "Механические дисковые тормоза Tektro для надежного торможения в любую погоду",
        wheels: "29'' Double Wall алюминиевые диски с антипрокольными покрышками",
        weight: "14.2 кг - оптимальный вес для маневренности",
        warranty: "2 года гарантии + бесплатное ТО"
      }
    },
    {
      id: 2,
      date: "24.01.2023", 
      title: "Первый готовый от самый попавший заказу время, что и в общем случае недоступен.",
      image: img2, // Второе изображение велосипеда
      specs: {
        frame: "Карбоновая рама Premium Carbon с пожизненной гарантией",
        fork: "RockShox Judy Silver 120mm с гидравлической регулировкой",
        drivetrain: "SRAM NX Eagle 1x12 скоростей - широкий диапазон передач",
        brakes: "Гидравлические дисковые Shimano с отличной модуляцией",
        wheels: "27.5'' Tubeless Ready с профессиональными покрышками",
        weight: "12.8 кг - легкий для быстрого разгона",
        warranty: "3 года гарантии + пожизненное обслуживание рамы"
      }
    },
    {
      id: 3,
      date: "24.01.2023",
      title: "Все новые последние велосипеды внедорожной конструкции из последней коллекции",
      image: img3, // Третье изображение велосипеда
      specs: {
        frame: "Стальная рама хром-молибден - прочность на века",
        fork: "Жесткая карбоновая вилка для максимальной передачи энергии",
        drivetrain: "Shimano 105 2x11 скоростей - шоссейная группа высокого класса",
        brakes: "Ободные тормоза Shimano 105 с отличной управляемостью",
        wheels: "700c легкосплавные диски с аэродинамическими спицами",
        weight: "9.5 кг - легкий для скоростной езды",
        warranty: "2 года + сервисное обслуживание"
      }
    },
    {
      id: 4,
      date: "24.01.2023",
      title: "Велосипед What Divergent для велосипедного гонке",
      image: img4, // Повторно используем первое изображение
      specs: {
        frame: "Титановая рама Grade 9 - непревзойденная прочность и легкость",
        fork: "Вилка с амортизатором 140mm для сложного рельефа",
        drivetrain: "Shimano XT 1x11 скоростей - профессиональная трансмиссия", 
        brakes: "Гидравлические дисковые XT с 4-поршневыми калиперами",
        wheels: "29'' Carbon Wheelset - максимальная жесткость и легкость",
        weight: "11.2 кг - оптимален для эндуро",
        warranty: "5 лет гарантии + премиум сервис"
      }
    }
  ];

  const sectionStyle = {
    backgroundColor: '#f5f5f5',
    padding: '60px 20px',
    fontFamily: 'Arial, sans-serif'
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto'
  };

  const titleStyle = {
    fontSize: '32px',
    fontWeight: 'bold',
    marginBottom: '40px',
    color: '#000',
    textTransform: 'uppercase',
    borderBottom: '3px solid #007bff',
    paddingBottom: '10px',
    display: 'inline-block'
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '20px',
    marginBottom: '30px'
  };

  const cardStyle = {
    backgroundColor: '#fff',
    borderRadius: '5px',
    overflow: 'hidden',
    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    border: '1px solid #ddd'
  };

  const imageContainerStyle = {
    height: '160px',
    backgroundColor: '#000',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff'
  };

  const dateStyle = {
    position: 'absolute',
    top: '10px',
    left: '10px',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    color: '#fff',
    padding: '3px 8px',
    borderRadius: '3px',
    fontSize: '11px',
    fontWeight: '600'
  };

  const contentStyle = {
    padding: '15px',
    backgroundColor: '#2d2d2d'
  };

  const cardTitleStyle = {
    fontSize: '13px',
    lineHeight: '1.4',
    color: '#fff',
    marginBottom: '12px',
    fontWeight: '400',
    minHeight: '40px'
  };

  const readMoreStyle = {
    color: '#999',
    fontSize: '11px',
    textDecoration: 'none',
    textTransform: 'uppercase'
  };

  const viewAllStyle = {
    textAlign: 'center',
    marginTop: '30px'
  };

  const viewAllLinkStyle = {
    color: '#999',
    fontSize: '13px',
    textDecoration: 'none'
  };

  // Modal styles
  const modalOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.95)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '20px',
    backdropFilter: 'blur(15px)',
    background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.95) 100%)'
  };

  const modalContentStyle = {
    backgroundColor: '#ffffff',
    borderRadius: '24px',
    padding: '0',
    maxWidth: '800px',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
    position: 'relative',
    boxShadow: '0 32px 64px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1)',
    transform: 'scale(0.85)',
    animation: 'modalSlideIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
    border: '1px solid rgba(226, 232, 240, 0.8)'
  };

  const closeButtonStyle = {
    position: 'absolute',
    top: '24px',
    right: '24px',
    backgroundColor: '#f1f5f9',
    border: 'none',
    fontSize: '18px',
    cursor: 'pointer',
    color: '#64748b',
    padding: '12px',
    borderRadius: '50%',
    width: '44px',
    height: '44px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    zIndex: 10,
    backdropFilter: 'blur(10px)'
  };

  const modalTitleStyle = {
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '30px',
    color: '#2d3748',
    paddingRight: '60px',
    lineHeight: '1.4'
  };

  const specsGridStyle = {
    display: 'grid',
    gap: '12px'
  };

  const specItemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: '20px 24px',
    marginBottom: '16px',
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    border: '1px solid #e2e8f0',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    position: 'relative',
    overflow: 'hidden'
  };

  const specLabelStyle = {
    fontWeight: '600',
    color: '#334155',
    flex: '0 0 140px',
    fontSize: '15px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  };

  const specValueStyle = {
    color: '#64748b',
    flex: '1',
    textAlign: 'right',
    fontSize: '14px',
    lineHeight: '1.6',
    fontWeight: '500'
  };

  const handleCardClick = (bike) => {
    setSelectedBike(bike);
  };

  const handleCloseModal = () => {
    setSelectedBike(null);
  };

  const handleCardMouseEnter = (e) => {
    e.currentTarget.style.transform = 'translateY(-2px)';
    e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.15)';
  };

  const handleCardMouseLeave = (e) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
  };

  // Media queries
  const mediaQueryStyle = `
    @keyframes modalSlideIn {
      0% {
        opacity: 0;
        transform: scale(0.85) translateY(40px);
      }
      50% {
        opacity: 0.8;
        transform: scale(0.95) translateY(10px);
      }
      100% {
        opacity: 1;
        transform: scale(1) translateY(0);
      }
    }

    @media (max-width: 1024px) {
      .reviews-grid {
        grid-template-columns: repeat(3, 1fr) !important;
      }
    }

    @media (max-width: 768px) {
      .reviews-grid {
        grid-template-columns: repeat(2, 1fr) !important;
        gap: 15px !important;
      }
      .reviews-title {
        font-size: 24px !important;
      }
      .modal-content {
        margin: 10px !important;
        padding: 30px !important;
        border-radius: 15px !important;
      }
    }
    
    @media (max-width: 480px) {
      .reviews-grid {
        grid-template-columns: 1fr !important;
      }
      .reviews-title {
        font-size: 20px !important;
      }
      .modal-content {
        padding: 25px !important;
      }
      .spec-item {
        flex-direction: column !important;
        align-items: flex-start !important;
      }
      .spec-value {
        text-align: left !important;
        margin-top: 8px !important;
        font-weight: 500;
      }
    }
  `;

  return (
    <>
      <style>{mediaQueryStyle}</style>
      <div style={sectionStyle}>
        <div style={containerStyle}>
          <h2 className="reviews-title" style={titleStyle}>
            ПОСЛЕДНИЕ ОБЗОРЫ
          </h2>
          
          <div className="reviews-grid" style={gridStyle}>
            {bikeReviews.map((bike) => (
              <div
                key={bike.id}
                style={cardStyle}
                onClick={() => handleCardClick(bike)}
                onMouseEnter={handleCardMouseEnter}
                onMouseLeave={handleCardMouseLeave}
              >
                <div style={{
                  ...imageContainerStyle,
                  backgroundImage: `url('${bike.image}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundColor: '#f0f0f0'
                }}>
                  <div style={dateStyle}>{bike.date}</div>
                </div>
                
              <div style={contentStyle}>
  <p style={cardTitleStyle}>{bike.title}</p>
  <Link to='/blog' style={readMoreStyle}>
    Подробнее
  </Link>
</div>

              </div>
            ))}
          </div>
          
          
<div style={viewAllStyle}>
  <Link to="/blog" style={viewAllLinkStyle}>
    Показать все
  </Link>
</div>
        </div>
        
        {/* Modal */}
        {selectedBike && (
          <div style={modalOverlayStyle} onClick={handleCloseModal}>
            <div 
              className="modal-content"
              style={modalContentStyle} 
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                style={closeButtonStyle}
                onClick={handleCloseModal}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#ef4444';
                  e.target.style.color = 'white';
                  e.target.style.transform = 'scale(1.1) rotate(90deg)';
                  e.target.style.boxShadow = '0 6px 20px rgba(239, 68, 68, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#f1f5f9';
                  e.target.style.color = '#64748b';
                  e.target.style.transform = 'scale(1) rotate(0deg)';
                  e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
                }}
              >
                ✕
              </button>
              
              {/* Заголовочная секция с фото */}
              <div style={{
                width: '100%',
                height: '320px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '24px 24px 0 0',
                position: 'relative',
                overflow: 'hidden',
                marginBottom: '0'
              }}>
                {/* Фоновое изображение */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundImage: `url('${selectedBike.image}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  opacity: 0.9
                }}></div>
                
                {/* Градиентный оверлей */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.8) 0%, rgba(30, 41, 59, 0.6) 100%)'
                }}></div>

                {/* Контент поверх фото */}
                <div style={{
                  position: 'absolute',
                  bottom: '32px',
                  left: '32px',
                  right: '80px',
                  color: 'white'
                }}>
                  <div style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(10px)',
                    padding: '16px 20px',
                    borderRadius: '16px',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                  }}>
                    <div style={{
                      fontSize: '12px',
                      opacity: 0.9,
                      marginBottom: '8px',
                      fontWeight: '500'
                    }}>
                      {selectedBike.date}
                    </div>
                    <h3 style={{
                      fontSize: '20px',
                      fontWeight: '700',
                      lineHeight: '1.3',
                      margin: 0,
                      textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
                    }}>
                      {selectedBike.title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Контентная секция */}
              <div style={{ padding: '40px' }}>
                <div style={{
                  textAlign: 'center',
                  marginBottom: '40px'
                }}>
                  <h4 style={{
                    fontSize: '24px',
                    fontWeight: '700',
                    color: '#1e293b',
                    margin: '0 0 12px 0',
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>
                    Технические характеристики
                  </h4>
                  <div style={{
                    width: '80px',
                    height: '4px',
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    margin: '0 auto',
                    borderRadius: '2px'
                  }}></div>
                </div>

              <div style={specsGridStyle}>
                {Object.entries(selectedBike.specs).map(([key, value]) => {
                  const labels = {
                    frame: '🚲 Рама',
                    fork: '🔧 Вилка', 
                    drivetrain: '⚙️ Привод',
                    brakes: '🛑 Тормоза',
                    wheels: '🎯 Колеса',
                    weight: '⚖️ Вес',
                    warranty: '🛡️ Гарантия'
                  };
                  
                  return (
                    <div 
                      key={key} 
                      className="spec-item" 
                      style={specItemStyle}
                      onMouseEnter={(e) => {
                        e.target.style.backgroundColor = '#f8fafc';
                        e.target.style.borderColor = '#667eea';
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.15)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.backgroundColor = '#ffffff';
                        e.target.style.borderColor = '#e2e8f0';
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
                      }}
                    >
                      <span style={specLabelStyle}>{labels[key]}:</span>
                      <span className="spec-value" style={specValueStyle}>{value}</span>
                    </div>
                  );
                })}
              </div>

              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ReviewsSection;