import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, User, Check, X, CheckCircle, Sparkles } from 'lucide-react';
import img1 from "../assets/фон.png";
import img2 from "../assets/Слой 2.png";
import NavMenu from "./upHeader"; 
import Contact from "./contact/Contact";
import "./Header.css";
import ContactOne from "./contact/ContactOne";
import Logo from "./Logo/Logo";
import { useTranslation } from 'react-i18next';
import Obzor from './Obzor/Obzor'
import Ekipirovka from './Ekipirovka/Ekipirovka'
import NewVelik from './NewVelik/NewVelik'
import Primushestva from './Primushestva/Primushestva'
import CatalogMenu from './menu/Menu'
import GornyiVelik from './mountain/Mountain'
import EuroBrand from './euro-brand/EuroBrand'

const Header = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  // ========== НОВАЯ СИСТЕМА АВТОРИЗАЦИИ ==========
  const [activeTab, setActiveTab] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [showOffcanvas, setShowOffcanvas] = useState(false);
  
  // Модальные окна
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const API_URL = "https://6864fa6e5b5d8d03397f1e5d.mockapi.io/klient/klient";

  // ========== ВАЛИДАЦИЯ ==========
  const validatePassword = (password) => {
    const minLength = password.length >= 8;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    return {
      minLength,
      hasUpper,
      hasLower,
      hasNumber,
      hasSpecial,
      isStrong: minLength && hasUpper && hasLower && hasNumber && hasSpecial
    };
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (activeTab === 'register') {
      if (!formData.username.trim()) {
        newErrors.username = 'Имя обязательно';
      }
      
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Подтвердите пароль';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Пароли не совпадают';
      }
    }

    if (!formData.email && activeTab === 'register') {
      newErrors.email = 'Email обязателен';
    } else if (formData.email && !validateEmail(formData.email)) {
      newErrors.email = 'Неверный формат email';
    }

    if (activeTab === 'login') {
      if (!formData.username.trim()) {
        newErrors.username = 'Имя пользователя обязательно';
      }
    }

    if (!formData.password) {
      newErrors.password = 'Пароль обязателен';
    } else if (activeTab === 'register' && !validatePassword(formData.password).isStrong) {
      newErrors.password = 'Пароль не соответствует требованиям';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ========== GOOGLE AUTH HANDLERS ==========
  const handleGoogleAuth = async () => {
    try {
      setIsLoading(true);
      
      // ДЕМОНСТРАЦИЯ: В реальном проекте здесь будет Google OAuth
      // Необходимо настроить:
      // 1. Google Cloud Console проект
      // 2. OAuth 2.0 Client ID
      // 3. Authorized domains
      // 4. Redirect URIs
      
      // Симуляция Google OAuth процесса
      setTimeout(() => {
        const mockGoogleUser = {
          id: 'google_' + Date.now(),
          username: 'Google User',
          email: 'user@gmail.com',
          picture: 'https://via.placeholder.com/100',
          provider: 'google'
        };
        
        localStorage.setItem("user", JSON.stringify(mockGoogleUser));
        setModalType('welcome-google');
        setShowModal(true);
        
        // Закрыть все модальные окна
        handleCloseRegisterModal();
        handleCloseLoginModal();
        
        setIsLoading(false);
      }, 2000); // Симуляция задержки
      
    } catch (error) {
      console.error("Ошибка Google Auth:", error);
      setErrors({ general: 'Ошибка входа через Google' });
      setIsLoading(false);
    }
  };

  // ========== ОБРАБОТЧИКИ ==========
  const handleRegister = async () => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password
        }),
      });

      if (response.ok) {
        const userData = await response.json();
        localStorage.setItem("user", JSON.stringify(userData));
        setModalType('success-register');
        setShowModal(true);
        handleCloseRegisterModal();
        
        setFormData({
          username: '',
          email: '',
          password: '',
          confirmPassword: ''
        });
      } else {
        setErrors({ general: 'Ошибка регистрации. Попробуйте снова.' });
      }
    } catch (error) {
      console.error("Ошибка регистрации:", error);
      setErrors({ general: 'Ошибка подключения к серверу' });
    }
  };

  const handleLogin = async () => {
    try {
      const response = await fetch(API_URL);
      const users = await response.json();
      
      const user = users.find(
        (u) => u.username === formData.username && u.password === formData.password
      );

      if (user) {
        localStorage.setItem("user", JSON.stringify(user));
        setModalType('welcome-login');
        setShowModal(true);
        handleCloseLoginModal();
        
        setFormData({
          username: '',
          email: '',
          password: '',
          confirmPassword: ''
        });
      } else {
        setErrors({ general: 'Неверный логин или пароль' });
      }
    } catch (error) {
      console.error("Ошибка входа:", error);
      setErrors({ general: 'Ошибка подключения к серверу' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    setErrors({});

    try {
      if (activeTab === 'register') {
        await handleRegister();
      } else {
        await handleLogin();
      }
    } finally {
      setIsLoading(false);
    }
  };

  // ========== МОДАЛЬНЫЕ ОКНА ==========
  const handleOpenRegisterModal = () => {
    setShowRegisterModal(true);
    setShowLoginModal(false);
    setActiveTab('register');
    setErrors({});
  };

  const handleCloseRegisterModal = () => {
    setShowRegisterModal(false);
    setFormData({
      username: '',
      email: '',
      password: '',
      confirmPassword: ''
    });
    setErrors({});
  };

  const handleOpenLoginModal = () => {
    setShowLoginModal(true);
    setShowRegisterModal(false);
    setActiveTab('login');
    setErrors({});
  };

  const handleCloseLoginModal = () => {
    setShowLoginModal(false);
    setFormData({
      username: '',
      email: '',
      password: '',
      confirmPassword: ''
    });
    setErrors({});
  };

  const handleProfileClick = () => {
    const user = localStorage.getItem("user");
    if (user) {
      navigate("/profile");
    } else {
      handleOpenRegisterModal();
    }
  };

  const handleFavoriteClick = () => navigate("/favorites");
  const handleCartClick = () => navigate("/cart");
  const handleVelikClick = () => navigate("/velosipedy");

  const user = JSON.parse(localStorage.getItem("user"));
  const passwordStrength = validatePassword(formData.password);

  // ========== КОМПОНЕНТ МОДАЛЬНОГО ОКНА ==========
  const Modal = ({ isOpen, onClose, type }) => {
    if (!isOpen) return null;

    const isRegisterSuccess = type === 'success-register';
    const isGoogleSuccess = type === 'welcome-google';
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const userName = storedUser?.username || formData.username || 'Пользователь';

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 9999 }}>
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center relative">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl opacity-30"></div>
          
          {/* Close Button */}
          <button 
            onClick={onClose}
            style={{ 
              position: 'absolute', 
              top: '1rem', 
              right: '1rem', 
              background: 'none', 
              border: 'none', 
              fontSize: '1.5rem', 
              cursor: 'pointer', 
              color: '#6b7280',
              zIndex: 20,
              width: '2rem',
              height: '2rem',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#f3f4f6';
              e.target.style.color = '#374151';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = '#6b7280';
            }}
            title="Закрыть"
          >
            ×
          </button>
          
          <div className="relative z-10">
            {isRegisterSuccess ? (
              <>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  Регистрация успешна! 🎉
                </h2>
                <p className="text-gray-600 mb-6">
                  Ваш аккаунт успешно создан. Добро пожаловать в нашу платформу!
                </p>
              </>
            ) : isGoogleSuccess ? (
              <>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-bold text-lg">G</span>
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  Вход через Google успешен! 🚀
                </h2>
                <p className="text-gray-600 mb-6">
                  Добро пожаловать, {userName}! Вы успешно вошли через Google.
                </p>
              </>
            ) : (
              <>
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-orange-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  Добро пожаловать, {userName}! 👋
                </h2>
                <p className="text-gray-600 mb-6">
                  Рады видеть вас снова! Желаем продуктивного дня.
                </p>
              </>
            )}
            
            <button
              onClick={onClose}
              style={{
                width: '100%',
                background: 'linear-gradient(135deg, #1f2937 0%, #374151 100%)',
                color: '#ffffff',
                fontWeight: '600',
                fontSize: '1.1rem',
                padding: '1rem 1.5rem',
                borderRadius: '12px',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                transform: 'translateY(0)',
                boxShadow: '0 4px 15px rgba(31, 41, 55, 0.3), 0 2px 4px rgba(0, 0, 0, 0.1)',
                letterSpacing: '0.5px',
                textTransform: 'uppercase'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 25px rgba(31, 41, 55, 0.4), 0 4px 8px rgba(0, 0, 0, 0.15)';
                e.target.style.background = 'linear-gradient(135deg, #374151 0%, #4b5563 100%)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(31, 41, 55, 0.3), 0 2px 4px rgba(0, 0, 0, 0.1)';
                e.target.style.background = 'linear-gradient(135deg, #1f2937 0%, #374151 100%)';
              }}
              onMouseDown={(e) => {
                e.target.style.transform = 'translateY(1px)';
                e.target.style.boxShadow = '0 2px 8px rgba(31, 41, 55, 0.3)';
              }}
              onMouseUp={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 25px rgba(31, 41, 55, 0.4), 0 4px 8px rgba(0, 0, 0, 0.15)';
              }}
            >
              <span style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                gap: '0.5rem'
              }}>
                {isRegisterSuccess ? (
                  <>
                    🎉 Начать работу
                  </>
                ) : isGoogleSuccess ? (
                  <>
                    🚀 Перейти в магазин
                  </>
                ) : (
                  <>
                    ✨ Продолжить
                  </>
                )}
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <header
        className="header-wrapper text-white"
        style={{ backgroundImage: `url(${img1})` }}
      >
        <div className="container d-flex justify-content-between align-items-center py-3">
          <img src={img2} alt="Logo" style={{ height: "60px" }} />

         <nav className="d-none d-md-flex align-items-center gap-4">
          <Link to="/tradein" className="nav-link">{t('nav.tradein')}</Link>
          <Link to="/velosipedy" className="nav-link">{t('nav.bicycles')}</Link>
          <Link to="/zapchasti" className="nav-link">{t('nav.parts')}</Link>
          <Link to="/ekipirovka" className="nav-link">{t('nav.equipment')}</Link>
          <Link to="/aksessuary" className="nav-link">{t('nav.accessories')}</Link>
          <Link to="/velosipedy" className="nav-link">{t('nav.stand')}</Link>
        </nav>

          <div className="d-flex align-items-center gap-3">
            <i className="bi bi-search" 
            onClick={handleVelikClick}
             style={{ cursor: "pointer" }}
            title="поиск"></i>
         
            <i
              className={`bi ${user ? "bi-person-fill" : "bi-person"} fs-5`}
              onClick={handleProfileClick}
              style={{ cursor: "pointer" }}
              title="Профиль"
            ></i>
            <i
              className="bi bi-heart fs-5"
              onClick={handleFavoriteClick}
              style={{ cursor: "pointer" }}
              title="Избранное"
            ></i>
            <i
              className="bi bi-cart fs-5"
              onClick={handleCartClick}
              style={{ cursor: "pointer" }}
              title="Корзина"
            ></i>
            <i
              className="bi bi-list fs-3"
              onClick={() => setShowOffcanvas(!showOffcanvas)}
              style={{ cursor: "pointer" }}
              title="Доп. Информация"
            ></i>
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

        <div className="container header-content text-start">
          <h1 className="display-2 fw-bold" dangerouslySetInnerHTML={{ __html: t('header.title') }} />
          <p className="lead mb-4" dangerouslySetInnerHTML={{ __html: t('header.description') }} />
          <button className="btn btn-warning px-4 py-2 fw-bold">
            <Link to="/velosipedy">{t('header.more')}</Link> 
          </button>
        </div>

        {showOffcanvas && (
          <div className="offcanvas-right show">
            <div className="offcanvas-header">
              <h5>{t('offcanvas.title')}</h5>
              <button className="close-btn" onClick={() => setShowOffcanvas(false)}>×</button>
            </div>
            <div className="offcanvas-body">
              <ul>
                <li><Link to="/about" onClick={() => setShowOffcanvas(false)}>{t('offcanvas.about')}</Link></li>
                <li><Link to="/workshop" onClick={() => setShowOffcanvas(false)}>{t('offcanvas.workshop')}</Link></li>
                <li><Link to="/storage" onClick={() => setShowOffcanvas(false)}>{t('offcanvas.storage')}</Link></li>
                <li><Link to="/warranty" onClick={() => setShowOffcanvas(false)}>{t('offcanvas.warranty')}</Link></li>
                <li><Link to="/terms" onClick={() => setShowOffcanvas(false)}>{t('offcanvas.terms')}</Link></li>
                <li><Link to="/delivery" onClick={() => setShowOffcanvas(false)}>{t('offcanvas.delivery')}</Link></li>
                <li><Link to="/blog" onClick={() => setShowOffcanvas(false)}>{t('offcanvas.blog')}</Link></li>
                <li><Link to="/contacts" onClick={() => setShowOffcanvas(false)}>{t('offcanvas.contacts')}</Link></li>
              </ul>
            </div>
          </div>
        )}

        {/* ========== НОВЫЕ МОДАЛЬНЫЕ ОКНА С УЛУЧШЕННЫМ ДИЗАЙНОМ ========== */}
        {showRegisterModal && (
          <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
            <div style={{ backgroundColor: 'white', borderRadius: '16px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', width: '100%', maxWidth: '28rem', overflow: 'hidden' }}>
              {/* Header Tabs */}
              <div style={{ display: 'flex', borderBottom: '1px solid #e5e7eb' }}>
                <button
                  onClick={() => setActiveTab('register')}
                  style={{
                    flex: 1,
                    padding: '1rem',
                    textAlign: 'center',
                    fontWeight: '500',
                    transition: 'all 0.2s',
                    color: activeTab === 'register' ? '#ea580c' : '#6b7280',
                    borderBottom: activeTab === 'register' ? '2px solid #ea580c' : 'none',
                    backgroundColor: activeTab === 'register' ? '#fff7ed' : 'transparent',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Регистрация
                </button>
                <button
                  onClick={() => {
                    setActiveTab('login');
                    handleCloseRegisterModal();
                    handleOpenLoginModal();
                  }}
                  style={{
                    flex: 1,
                    padding: '1rem',
                    textAlign: 'center',
                    fontWeight: '500',
                    transition: 'all 0.2s',
                    color: '#6b7280',
                    border: 'none',
                    backgroundColor: 'transparent',
                    cursor: 'pointer'
                  }}
                >
                  Войти
                </button>
              </div>

              {/* Form */}
              <div style={{ padding: '2rem' }}>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <button 
                    type="button"
                    onClick={handleCloseRegisterModal}
                    style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#6b7280' }}
                  >
                    ×
                  </button>

                  {/* General Error */}
                  {errors.general && (
                    <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '0.5rem', padding: '0.75rem' }}>
                      <p style={{ color: '#dc2626', fontSize: '0.875rem', margin: 0 }}>{errors.general}</p>
                    </div>
                  )}

                  {/* Username field */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
                      Имя пользователя
                    </label>
                    <div style={{ position: 'relative' }}>
                      <User style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', width: '1.25rem', height: '1.25rem' }} />
                      <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleInputChange}
                        placeholder="Введите имя пользователя"
                        style={{
                          width: '100%',
                          paddingLeft: '3rem',
                          paddingRight: '1rem',
                          paddingTop: '0.75rem',
                          paddingBottom: '0.75rem',
                          border: `1px solid ${errors.username ? '#ef4444' : '#d1d5db'}`,
                          borderRadius: '0.5rem',
                          outline: 'none',
                          transition: 'all 0.2s',
                          fontSize: '1rem',
                          color: '#000000'
                        }}
                      />
                    </div>
                    {errors.username && (
                      <p style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', margin: 0 }}>{errors.username}</p>
                    )}
                  </div>

                  {/* Email field */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
                      E-mail
                    </label>
                    <div style={{ position: 'relative' }}>
                      <Mail style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', width: '1.25rem', height: '1.25rem' }} />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Введите e-mail"
                        style={{
                          width: '100%',
                          paddingLeft: '3rem',
                          paddingRight: '1rem',
                          paddingTop: '0.75rem',
                          paddingBottom: '0.75rem',
                          border: `1px solid ${errors.email ? '#ef4444' : '#d1d5db'}`,
                          borderRadius: '0.5rem',
                          outline: 'none',
                          transition: 'all 0.2s',
                          fontSize: '1rem',
                          color: '#000000'
                        }}
                      />
                    </div>
                    {errors.email && (
                      <p style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', margin: 0 }}>{errors.email}</p>
                    )}
                  </div>

                  {/* Password field */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
                      Пароль
                    </label>
                    <div style={{ position: 'relative' }}>
                      <Lock style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', width: '1.25rem', height: '1.25rem' }} />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="Введите пароль"
                        style={{
                          width: '100%',
                          paddingLeft: '3rem',
                          paddingRight: '3rem',
                          paddingTop: '0.75rem',
                          paddingBottom: '0.75rem',
                          border: `1px solid ${errors.password ? '#ef4444' : '#d1d5db'}`,
                          borderRadius: '0.5rem',
                          outline: 'none',
                          transition: 'all 0.2s',
                          fontSize: '1rem',
                          color: '#000000'
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer' }}
                      >
                        {showPassword ? <EyeOff style={{ width: '1.25rem', height: '1.25rem' }} /> : <Eye style={{ width: '1.25rem', height: '1.25rem' }} />}
                      </button>
                    </div>
                    {errors.password && (
                      <p style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', margin: 0 }}>{errors.password}</p>
                    )}
                    
                    {/* Password strength indicator */}
                    {formData.password && (
                      <div style={{ marginTop: '0.5rem' }}>
                        <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Требования к паролю:</div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.25rem', fontSize: '0.75rem', marginTop: '0.25rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', color: passwordStrength.minLength ? '#059669' : '#ef4444' }}>
                            {passwordStrength.minLength ? <Check style={{ width: '0.75rem', height: '0.75rem', marginRight: '0.25rem' }} /> : <X style={{ width: '0.75rem', height: '0.75rem', marginRight: '0.25rem' }} />}
                            Минимум 8 символов
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', color: passwordStrength.hasUpper ? '#059669' : '#ef4444' }}>
                            {passwordStrength.hasUpper ? <Check style={{ width: '0.75rem', height: '0.75rem', marginRight: '0.25rem' }} /> : <X style={{ width: '0.75rem', height: '0.75rem', marginRight: '0.25rem' }} />}
                            Заглавная буква
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', color: passwordStrength.hasLower ? '#059669' : '#ef4444' }}>
                            {passwordStrength.hasLower ? <Check style={{ width: '0.75rem', height: '0.75rem', marginRight: '0.25rem' }} /> : <X style={{ width: '0.75rem', height: '0.75rem', marginRight: '0.25rem' }} />}
                            Строчная буква
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', color: passwordStrength.hasNumber ? '#059669' : '#ef4444' }}>
                            {passwordStrength.hasNumber ? <Check style={{ width: '0.75rem', height: '0.75rem', marginRight: '0.25rem' }} /> : <X style={{ width: '0.75rem', height: '0.75rem', marginRight: '0.25rem' }} />}
                            Цифра
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', color: passwordStrength.hasSpecial ? '#059669' : '#ef4444' }}>
                            {passwordStrength.hasSpecial ? <Check style={{ width: '0.75rem', height: '0.75rem', marginRight: '0.25rem' }} /> : <X style={{ width: '0.75rem', height: '0.75rem', marginRight: '0.25rem' }} />}
                            Спец. символ
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Confirm Password field */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
                      Подтвердите пароль
                    </label>
                    <div style={{ position: 'relative' }}>
                      <Lock style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', width: '1.25rem', height: '1.25rem' }} />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        placeholder="Подтвердите пароль"
                        style={{
                          width: '100%',
                          paddingLeft: '3rem',
                          paddingRight: '3rem',
                          paddingTop: '0.75rem',
                          paddingBottom: '0.75rem',
                          border: `1px solid ${errors.confirmPassword ? '#ef4444' : '#d1d5db'}`,
                          borderRadius: '0.5rem',
                          outline: 'none',
                          transition: 'all 0.2s',
                          fontSize: '1rem',
                          color: '#000000'
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer' }}
                      >
                        {showConfirmPassword ? <EyeOff style={{ width: '1.25rem', height: '1.25rem' }} /> : <Eye style={{ width: '1.25rem', height: '1.25rem' }} />}
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <p style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', margin: 0 }}>{errors.confirmPassword}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    style={{
                      width: '100%',
                      backgroundColor: isLoading ? '#fed7aa' : '#ea580c',
                      color: 'white',
                      fontWeight: '500',
                      paddingTop: '0.75rem',
                      paddingBottom: '0.75rem',
                      paddingLeft: '1rem',
                      paddingRight: '1rem',
                      borderRadius: '0.5rem',
                      border: 'none',
                      cursor: isLoading ? 'not-allowed' : 'pointer',
                      transition: 'all 0.2s',
                      fontSize: '1rem'
                    }}
                  >
                    {isLoading ? (
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <div style={{ 
                          width: '1.25rem', 
                          height: '1.25rem', 
                          border: '2px solid transparent', 
                          borderTop: '2px solid white', 
                          borderRadius: '50%', 
                          animation: 'spin 1s linear infinite',
                          marginRight: '0.5rem'
                        }}></div>
                        Регистрация...
                      </div>
                    ) : (
                      'Зарегистрироваться'
                    )}
                  </button>
                </form>

                {/* Switch to login */}
                <div style={{ marginTop: '1.5rem', textAlign: 'center', borderTop: '1px solid #e5e7eb', paddingTop: '1.5rem' }}>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>
                    У меня есть аккаунт?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        handleCloseRegisterModal();
                        handleOpenLoginModal();
                      }}
                      style={{ color: '#ea580c', fontWeight: '500', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
                    >
                      Войти
                    </button>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {showLoginModal && (
          <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
            <div style={{ backgroundColor: 'white', borderRadius: '16px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', width: '100%', maxWidth: '28rem', overflow: 'hidden' }}>
              {/* Header Tabs */}
              <div style={{ display: 'flex', borderBottom: '1px solid #e5e7eb' }}>
                <button
                  onClick={() => {
                    setActiveTab('register');
                    handleCloseLoginModal();
                    handleOpenRegisterModal();
                  }}
                  style={{
                    flex: 1,
                    padding: '1rem',
                    textAlign: 'center',
                    fontWeight: '500',
                    transition: 'all 0.2s',
                    color: '#6b7280',
                    border: 'none',
                    backgroundColor: 'transparent',
                    cursor: 'pointer'
                  }}
                >
                  Регистрация
                </button>
                <button
                  onClick={() => setActiveTab('login')}
                  style={{
                    flex: 1,
                    padding: '1rem',
                    textAlign: 'center',
                    fontWeight: '500',
                    transition: 'all 0.2s',
                    color: activeTab === 'login' ? '#ea580c' : '#6b7280',
                    borderBottom: activeTab === 'login' ? '2px solid #ea580c' : 'none',
                    backgroundColor: activeTab === 'login' ? '#fff7ed' : 'transparent',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Войти
                </button>
              </div>

              {/* Form */}
              <div style={{ padding: '2rem' }}>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <button 
                    type="button"
                    onClick={handleCloseLoginModal}
                    style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#6b7280' }}
                  >
                    ×
                  </button>

                  {/* General Error */}
                  {errors.general && (
                    <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '0.5rem', padding: '0.75rem' }}>
                      <p style={{ color: '#dc2626', fontSize: '0.875rem', margin: 0 }}>{errors.general}</p>
                    </div>
                  )}

                  {/* Username field */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
                      Имя пользователя
                    </label>
                    <div style={{ position: 'relative' }}>
                      <User style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', width: '1.25rem', height: '1.25rem' }} />
                      <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleInputChange}
                        placeholder="Введите имя пользователя"
                        style={{
                          width: '100%',
                          paddingLeft: '3rem',
                          paddingRight: '1rem',
                          paddingTop: '0.75rem',
                          paddingBottom: '0.75rem',
                          border: `1px solid ${errors.username ? '#ef4444' : '#d1d5db'}`,
                          borderRadius: '0.5rem',
                          outline: 'none',
                          transition: 'all 0.2s',
                          fontSize: '1rem'
                        }}
                      />
                    </div>
                    {errors.username && (
                      <p style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', margin: 0 }}>{errors.username}</p>
                    )}
                  </div>

                  {/* Password field */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
                      Пароль
                    </label>
                    <div style={{ position: 'relative' }}>
                      <Lock style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', width: '1.25rem', height: '1.25rem' }} />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="Введите пароль"
                        style={{
                          width: '100%',
                          paddingLeft: '3rem',
                          paddingRight: '3rem',
                          paddingTop: '0.75rem',
                          paddingBottom: '0.75rem',
                          border: `1px solid ${errors.password ? '#ef4444' : '#d1d5db'}`,
                          borderRadius: '0.5rem',
                          outline: 'none',
                          transition: 'all 0.2s',
                          fontSize: '1rem'
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer' }}
                      >
                        {showPassword ? <EyeOff style={{ width: '1.25rem', height: '1.25rem' }} /> : <Eye style={{ width: '1.25rem', height: '1.25rem' }} />}
                      </button>
                    </div>
                    {errors.password && (
                      <p style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', margin: 0 }}>{errors.password}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    style={{
                      width: '100%',
                      backgroundColor: isLoading ? '#fed7aa' : '#ea580c',
                      color: 'white',
                      fontWeight: '500',
                      paddingTop: '0.75rem',
                      paddingBottom: '0.75rem',
                      paddingLeft: '1rem',
                      paddingRight: '1rem',
                      borderRadius: '0.5rem',
                      border: 'none',
                      cursor: isLoading ? 'not-allowed' : 'pointer',
                      transition: 'all 0.2s',
                      fontSize: '1rem'
                    }}
                  >
                    {isLoading ? (
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <div style={{ 
                          width: '1.25rem', 
                          height: '1.25rem', 
                          border: '2px solid transparent', 
                          borderTop: '2px solid white', 
                          borderRadius: '50%', 
                          animation: 'spin 1s linear infinite',
                          marginRight: '0.5rem'
                        }}></div>
                        Вход...
                      </div>
                    ) : (
                      'Войти'
                    )}
                  </button>

                  {/* Google Login Button */}
                  <div style={{ position: 'relative', marginTop: '1rem' }}>
                    <div style={{ position: 'absolute', inset: '0', display: 'flex', alignItems: 'center' }}>
                      <div style={{ width: '100%', borderTop: '1px solid #e5e7eb' }}></div>
                    </div>
                    <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', fontSize: '0.875rem' }}>
                      <span style={{ padding: '0 0.5rem', backgroundColor: 'white', color: '#6b7280' }}>
                        или
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleGoogleAuth}
                    disabled={isLoading}
                    style={{
                      width: '100%',
                      backgroundColor: 'white',
                      border: '1px solid #d1d5db',
                      color: '#374151',
                      fontWeight: '500',
                      paddingTop: '0.75rem',
                      paddingBottom: '0.75rem',
                      paddingLeft: '1rem',
                      paddingRight: '1rem',
                      borderRadius: '0.5rem',
                      cursor: isLoading ? 'not-allowed' : 'pointer',
                      transition: 'all 0.2s',
                      fontSize: '1rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginTop: '1rem'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#f9fafb'}
                    onMouseOut={(e) => e.target.style.backgroundColor = 'white'}
                  >
                    <img 
                      src="https://developers.google.com/identity/images/g-logo.png" 
                      alt="Google" 
                      style={{ width: '1.25rem', height: '1.25rem', marginRight: '0.75rem' }}
                    />
                    {isLoading ? 'Подключение...' : 'Войти через Google'}
                  </button>

                  {/* Forgot Password */}
                  <div style={{ textAlign: 'center' }}>
                    <button
                      type="button"
                      style={{ color: '#ea580c', fontSize: '0.875rem', fontWeight: '500', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
                      onClick={() => alert('Восстановление пароля (в разработке)')}
                    >
                      Забыли пароль?
                    </button>
                  </div>
                </form>

                {/* Switch to register */}
                <div style={{ marginTop: '1.5rem', textAlign: 'center', borderTop: '1px solid #e5e7eb', paddingTop: '1.5rem' }}>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>
                    Нет аккаунта?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        handleCloseLoginModal();
                        handleOpenRegisterModal();
                      }}
                      style={{ color: '#ea580c', fontWeight: '500', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
                    >
                      Зарегистрироваться
                    </button>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Success Modal */}
        <Modal 
          isOpen={showModal} 
          onClose={() => setShowModal(false)} 
          type={modalType}
        />
      </header>
      
      <NavMenu />
      <Logo/>
      <NewVelik/>
      <CatalogMenu/>
      <GornyiVelik/>
      <EuroBrand/>
      <Primushestva/>
      <Ekipirovka/>
      <Obzor/>
      <ContactOne/>
      <Contact/>
    </>
  );
};

export default Header;
