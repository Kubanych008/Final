import React, { useState } from "react";
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '../Cart'; // импортируем хук корзины
import img2 from '../../assets/Слой 2.png'
import './InterF.css';

const InterF = () => {
  const [showOffcanvas, setShowOffcanvas] = useState(false);
  const { t, i18n } = useTranslation();
  const { getCartItemsCount } = useCart(); // используем хук корзины

  const cartItemsCount = getCartItemsCount();

  return (
    <div>
      <header className="header">
        <div className="container d-flex justify-content-between align-items-center py-3">
          <div className="logo">
            <Link to="/" className="logo" style={{ textDecoration: "none", color: "inherit" }}>
  <img src={img2} alt="" />
</Link>

          </div>

          <nav className="nav-links d-none d-md-flex align-items-center gap-4">
            <Link to="/tradein" className="nav-link">{t('nav.tradein')}</Link>
            <Link to="/velosipedy" className="nav-link">{t('nav.bicycles')}</Link>
            <Link to="/zapchasti" className="nav-link">{t('nav.parts')}</Link>
            <Link to="/ekipirovka" className="nav-link">{t('nav.equipment')}</Link>
            <Link to="/aksessuary" className="nav-link">{t('nav.accessories')}</Link>
            <Link to="/velostanki" className="nav-link">{t('nav.stand')}</Link>
          </nav>

          <div className="icons d-flex align-items-center gap-3">
            <i className="bi bi-search" title="Поиск"></i>

            <Link to="/profile" title="Профиль" style={{ color: "inherit" }}>
              <i className="bi bi-person" style={{ cursor: "pointer" }}></i>
            </Link>

            <Link to="/favorites" title="Избранное" style={{ color: "inherit" }}>
              <i className="bi bi-heart" style={{ cursor: "pointer" }}></i>
            </Link>

            {/* 👇 ЗАМЕНИТЬ ЭТУ ЧАСТЬ */}
            <Link to="/cart" title="Корзина" style={{ color: "inherit", position: "relative" }}>
              <i className="bi bi-cart" style={{ cursor: "pointer" }}></i>
              {cartItemsCount > 0 && (
                <span 
                  className="cart-badge"
                  style={{
                    position: "absolute",
                    top: "-8px",
                    right: "-8px",
                    backgroundColor: "#dc3545",
                    color: "white",
                    borderRadius: "50%",
                    width: "20px",
                    height: "20px",
                    fontSize: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "bold"
                  }}
                >
                  {cartItemsCount > 99 ? '99+' : cartItemsCount}
                </span>
              )}
            </Link>
            {/* 👆 ДО СЮДА */}

            {/* остальной код без изменений */}
            <i
              className="bi bi-list menu-toggle"
              onClick={() => setShowOffcanvas(true)}
              title="Доп. Информация"
              style={{ cursor: "pointer" }}
            ></i>

            <div className="language-switcher d-flex gap-2 align-items-center ml-3">
              <button
                onClick={() => i18n.changeLanguage('ru')}
                className={`lang-btn ${i18n.language === 'ru' ? 'active' : ''}`}
                title="Русский"
              >
                RU
              </button>
              <button
                onClick={() => i18n.changeLanguage('en')}
                className={`lang-btn ${i18n.language === 'en' ? 'active' : ''}`}
                title="English"
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* остальной код offcanvas без изменений */}
      {showOffcanvas && (
  <div className="offcanvas-right show">
    <div className="offcanvas-header">
      <h5>{t('offcanvas.title')}</h5>
      <button className="close-btn" onClick={() => setShowOffcanvas(false)}>×</button>
    </div>
    <div className="offcanvas-body">
      <ul>
        <li>
          <Link to="/about" onClick={() => setShowOffcanvas(false)}>
            {t('offcanvas.about')}
          </Link>
        </li>
        <li>
          <Link to="/workshop" onClick={() => setShowOffcanvas(false)}>
            {t('offcanvas.workshop')}
          </Link>
        </li>
        <li>
          <Link to="/storage" onClick={() => setShowOffcanvas(false)}>
            {t('offcanvas.storage')}
          </Link>
        </li>
        <li>
          <Link to="/warranty" onClick={() => setShowOffcanvas(false)}>
            {t('offcanvas.warranty')}
          </Link>
        </li>
        <li>
          <Link to="/terms" onClick={() => setShowOffcanvas(false)}>
            {t('offcanvas.terms')}
          </Link>
        </li>
        <li>
          <Link to="/delivery" onClick={() => setShowOffcanvas(false)}>
            {t('offcanvas.delivery')}
          </Link>
        </li>
        <li>
          <Link to="/blog" onClick={() => setShowOffcanvas(false)}>
            {t('offcanvas.blog')}
          </Link>
        </li>
        <li>
          <Link to="/contacts" onClick={() => setShowOffcanvas(false)}>
            {t('offcanvas.contacts')}
          </Link>
        </li>
      </ul>
    </div>
  </div>
)}

    </div>
  );
};

export default InterF;