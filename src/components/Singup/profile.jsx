import React, { useState, useEffect } from "react";
import InterF from '../Interfeis/InterF'
import Contact from '../contact/Contact'
import img1 from '../../assets/image 23.png'
import img2 from '../../assets/image 23 (1).png'
import img3 from '../../assets/image 23 (2).png'
import img4 from '../../assets/image 23 (3).png'
import img5 from '../../assets/image 23 (4).png'
import img6 from '../../assets/image 23 (5).png'
import img7 from '../../assets/image 23 (6).png'
import img8 from '../../assets/image 23 (7).png'
import img9 from '../../assets/image 23 (8).png'
import { 
  User, Edit3, Save, X, Package, Heart, ShoppingCart, 
  Phone, Mail, MapPin, Home, Settings, LogOut, 
  CheckCircle, AlertCircle, Star, TrendingUp,
  Calendar, Clock, CreditCard, Truck, Award, Lock, Menu
} from 'lucide-react';

const useStoredState = (key, initialValue) => {
  const [state, setState] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return initialValue;
    }
  });

  const setStoredState = (value) => {
    setState(value);
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  };

  return [state, setStoredState];
};

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [apiLoading, setApiLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // State management
  const [favorites, setFavorites] = useStoredState('favorites', []);
  const [cart] = useStoredState('cart', []);
  const [currentUserId, setCurrentUserId] = useState('1'); // Для тестирования

  const [formData, setFormData] = useState({
    id: '',
    login: '',
    username: '',
    lastname: '',
    email: '',
    phone: '',
    city: '',
    street: '',
    house: '',
    apartment: '',
    floor: ''
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  // API Functions
  const fetchUserData = async (userId) => {
    try {
      setApiLoading(true);
      const response = await fetch(`https://6864fa6e5b5d8d03397f1e5d.mockapi.io/klient/klient/${userId}`);
      if (response.ok) {
        const userData = await response.json();
        setFormData({
          id: userData.id || '',
          login: userData.login || '',
          username: userData.username || '',
          lastname: userData.lastname || '',
          email: userData.email || '',
          phone: userData.phone || '',
          city: userData.city || '',
          street: userData.street || '',
          house: userData.house || '',
          apartment: userData.apartment || '',
          floor: userData.floor || ''
        });
      }
    } catch (error) {
      console.error('Ошибка загрузки данных пользователя:', error);
    } finally {
      setApiLoading(false);
    }
  };

  const updateUserData = async (userData) => {
    try {
      const response = await fetch(`https://6864fa6e5b5d8d03397f1e5d.mockapi.io/klient/klient/${userData.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData)
      });
      return response.ok;
    } catch (error) {
      console.error('Ошибка обновления данных:', error);
      return false;
    }
  };

  // Load user data on component mount
  useEffect(() => {
    fetchUserData(currentUserId);
  }, [currentUserId]);

  // Создаем статические изображения велосипедов
  const bikeImages = [
img1, img2, img3, img4, img5, img6, img7, img8, img9
  ];

  // Generate bike data
  const generateBikesForPage = (page) => {
    const baseIds = [20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160];
    const brands = ['Scott', 'Trek', 'Orbea', 'Look', 'BMC', 'Giant', 'Specialized', 'Cannondale', 'Santa Cruz', 'Merida'];
    const countries = ['ch', 'us', 'es', 'fr', 'it', 'de'];
    const models = [
      'Scale Elite Pro', 'Fuel EX Carbon', 'ALMA H10', 'Carbon Elite XT', 'Teamelite 01', 
      'TCR Advanced Pro', 'Epic Expert', 'F-Si Carbon World Cup', 'Scalpel Hi-MOD', 'Tarmac SL7'
    ];

    return baseIds.map((baseId, index) => {
      const id = baseId + (page * 100) + index;
      const brand = brands[index % brands.length];
      const model = models[index % models.length];
      const country = countries[index % countries.length];
      const year = 2022 + (page % 3);
      const basePrice = 25000 + (index * 8000) + (page * 5000);
      const hasDiscount = Math.random() > 0.6;
      
      return {
        id: id,
        name: `${brand} ${model} ${year}`,
        price: hasDiscount ? Math.floor(basePrice * 0.85) : basePrice,
        originalPrice: hasDiscount ? basePrice : null,
        image: bikeImages[index % bikeImages.length],
        country: country,
        inStock: Math.random() > 0.15,
        onSale: hasDiscount,
        rating: (4 + Math.random()).toFixed(1),
        reviews: Math.floor(Math.random() * 200) + 10
      };
    });
  };

  const baseBikes = [
    {
      id: 1,
      name: 'Look 979 BLACK FLUO YELLOW GREEN XT 24118',
      price: 145000,
      originalPrice: null,
      image: img1,
      country: 'ch',
      inStock: true,
      onSale: false,
      rating: '4.8',
      reviews: 156
    },
    {
      id: 2,
      name: 'Trek Dual Sport 2 Multianne Hybr 2022',
      price: 42900,
      originalPrice: null,
      image: img2,
      country: 'it',
      inStock: true,
      onSale: true,
      rating: '4.5',
      reviews: 89
    }
  ];

  const allBikes = [
    ...baseBikes,
    ...generateBikesForPage(1),
    ...generateBikesForPage(2),
    ...generateBikesForPage(3)
  ];

  const wishlistItems = allBikes.filter(bike => favorites.includes(bike.id));

  const toggleFavorite = (bikeId) => {
    setFavorites(prev => {
      if (prev.includes(bikeId)) {
        return prev.filter(id => id !== bikeId);
      } else {
        return [...prev, bikeId];
      }
    });
  };

  const countryFlags = {
    'ch': '🇨🇭', 'it': '🇮🇹', 'fr': '🇫🇷', 'es': '🇪🇸', 'us': '🇺🇸', 'de': '🇩🇪'
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    const success = await updateUserData(formData);
    
    if (success) {
      setShowSuccessModal(true);
      setTimeout(() => setShowSuccessModal(false), 3000);
    } else {
      alert("Ошибка при сохранении данных");
    }
    
    setIsLoading(false);
  };

  const handlePasswordSave = async (e) => {
    e.preventDefault();
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("Пароли не совпадают!");
      return;
    }

    if (passwordData.newPassword.length < 6) {
      alert("Пароль должен содержать минимум 6 символов!");
      return;
    }

    setPasswordLoading(true);
    
    const updatedData = {
      ...formData,
      password: passwordData.newPassword
    };
    
    const success = await updateUserData(updatedData);
    
    if (success) {
      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      });
      setShowSuccessModal(true);
      setTimeout(() => setShowSuccessModal(false), 3000);
    } else {
      alert("Ошибка при изменении пароля");
    }
    
    setPasswordLoading(false);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
  };

  const getTotalCartPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalCartItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  // Меню слева как на изображении
  const menuItems = [
    { id: 'history', label: 'История заказов', active: false },
    { id: 'personal', label: 'Персональные данные', active: activeTab === 'personal' },
    { id: 'password', label: 'Смена пароля', active: activeTab === 'password' },
    { id: 'wishlist', label: 'Список желаний', active: activeTab === 'wishlist' },
    { id: 'logout', label: 'Выход', active: false, isButton: true }
  ];

  // Product card component
  const ProductCard = ({ item, isCart = false, onToggleFavorite }) => {
    const isFavorite = favorites.includes(item.id);
    
    return (
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
        <div className="relative">
          <img 
            src={item.image}
            alt={item.name}
            className="w-full h-48 object-cover bg-gray-100"
          />
          
          <div className="absolute top-3 left-3 flex gap-2">
            <span className="text-lg">{countryFlags[item.country]}</span>
            {onToggleFavorite && (
              <button
                onClick={() => onToggleFavorite(item.id)}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  isFavorite 
                    ? 'bg-pink-500 text-white' 
                    : 'bg-white/80 text-gray-600 hover:bg-pink-500 hover:text-white'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
            )}
          </div>

          {item.onSale && (
            <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
              Скидка
            </div>
          )}
        </div>

        <div className="p-4">
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
            {item.name}
          </h3>
          
          <div className="flex items-center gap-2 mb-3">
            <span className="font-bold text-lg text-blue-600">{formatPrice(item.price)}</span>
            {item.originalPrice && (
              <span className="text-gray-400 line-through text-sm">
                {formatPrice(item.originalPrice)}
              </span>
            )}
          </div>

          {isCart && item.quantity && (
            <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Количество:</span>
                <span className="font-semibold text-blue-600">{item.quantity} шт.</span>
              </div>
              <div className="flex justify-between items-center text-sm mt-1">
                <span className="text-gray-600">Итого:</span>
                <span className="font-bold text-blue-600">{formatPrice(item.price * item.quantity)}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Success Modal
  const SuccessModal = () => (
    showSuccessModal && (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-xl p-6 text-center max-w-sm w-full">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            {activeTab === 'password' ? 'Пароль изменен!' : 'Данные сохранены!'}
          </h3>
          <p className="text-gray-600 mb-4">
            {activeTab === 'password' ? 'Ваш пароль успешно обновлен' : 'Ваши личные данные успешно обновлены'}
          </p>
          <button
            onClick={() => setShowSuccessModal(false)}
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Отлично
          </button>
        </div>
      </div>
    )
  );

  if (apiLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Загрузка данных...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <InterF/>
      {/* Мобильный хедер */}
      <div className="lg:hidden bg-white border-b p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-900">Мой аккаунт</h1>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 hover:bg-gray-50 transition-colors"
        >
          <Menu className="w-6 h-6 text-gray-600" />
        </button>
      </div>

      <div className="flex">
        {/* Мобильное меню overlay */}
        {mobileMenuOpen && (
          <div 
            className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Левая боковая панель - ТОЧНО КАК НА ИЗОБРАЖЕНИИ */}
        <div className={`
          fixed lg:static inset-y-0 left-0 z-50 lg:z-0
          w-80 bg-white min-h-screen border-r border-gray-100 p-6
          transform lg:transform-none transition-transform duration-300
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          {/* Мобильная кнопка закрытия */}
          <div className="lg:hidden flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Мой аккаунт</h2>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 hover:bg-gray-50 transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>
          
          {/* Десктопный заголовок - ТОЧНО КАК НА ИЗОБРАЖЕНИИ */}
          <h2 className="hidden lg:block text-xl font-bold text-gray-900 mb-8">Мой аккаунт</h2>
          
          {/* Меню - ТОЧНО КАК НА ИЗОБРАЖЕНИИ */}
          <div className="space-y-1">
            {menuItems.map((item) => (
              <div key={item.id}>
                {item.isButton ? (
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors font-medium"
                  >
                    {item.label}
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 transition-colors font-medium ${
                      activeTab === item.id
                        ? 'bg-orange-500 hover:bg-orange-600 text-white'
                        : 'text-gray-700 hover:bg-orange-100'
                    }`}
                  >
                    {item.label}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Основная область контента - ТОЧНО КАК НА ИЗОБРАЖЕНИИ */}
        <div className="flex-1 bg-white p-8">
          {/* Персональные данные */}
          {activeTab === 'personal' && (
            <div className="bg-white">
              <h1 className="text-2xl font-bold text-gray-900 mb-8 text-center tracking-wide">ПЕРСОНАЛЬНЫЕ ДАННЫЕ</h1>
              
              {/* Форма - ТОЧНО КАК НА ИЗОБРАЖЕНИИ */}
              <form onSubmit={handleSave} className="max-w-2xl mx-auto space-y-6">
                {/* Первая строка: Логин + Имя пользователя */}
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Логин
                    </label>
                    <input
                      type="text"
                      name="login"
                      value={formData.login}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-100 border-0 hover:bg-gray-200 focus:bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Имя пользователя
                    </label>
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-100 border-0 hover:bg-gray-200 focus:bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Фамилия */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Фамилия
                  </label>
                  <input
                    type="text"
                    name="lastname"
                    value={formData.lastname}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-100 border-0 hover:bg-gray-200 focus:bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
                  />
                </div>

                {/* E-mail */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    E-mail
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-100 border-0 hover:bg-gray-200 focus:bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
                  />
                </div>

                {/* Телефон */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Телефон
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-100 border-0 hover:bg-gray-200 focus:bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
                  />
                </div>

                {/* Город */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Город
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-100 border-0 hover:bg-gray-200 focus:bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
                  />
                </div>

                {/* Улица */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Улица
                  </label>
                  <input
                    type="text"
                    name="street"
                    value={formData.street}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-100 border-0 hover:bg-gray-200 focus:bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
                  />
                </div>

                {/* Последняя строка: Дом + Квартира - ТОЧНО КАК НА ИЗОБРАЖЕНИИ */}
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Дом
                    </label>
                    <input
                      type="text"
                      name="house"
                      value={formData.house}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-100 border-0 hover:bg-gray-200 focus:bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Этаж
                    </label>
                    <input
                      type="text"
                      name="floor"
                      value={formData.floor || ''}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-100 border-0 hover:bg-gray-200 focus:bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Квартира
                    </label>
                    <input
                      type="text"
                      name="apartment"
                      value={formData.apartment}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-100 border-0 hover:bg-gray-200 focus:bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Кнопка - ТОЧНО КАК НА ИЗОБРАЖЕНИИ */}
                <div className="text-center mt-8">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="px-12 py-3 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 disabled:bg-orange-300 text-white font-medium transition-all duration-200 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95"
                  >
                    {isLoading ? 'Сохранение...' : 'Изменить'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Смена пароля */}
          {activeTab === 'password' && (
            <div className="bg-white">
              <h1 className="text-2xl font-bold text-gray-900 mb-8 text-center tracking-wide">СМЕНА ПАРОЛЯ</h1>
              
              <form onSubmit={handlePasswordSave} className="max-w-lg mx-auto space-y-6">
                {/* Текущий пароль */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Текущий пароль
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="password"
                      name="currentPassword"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                      className="w-full pl-12 pr-4 py-3 bg-gray-100 border-0 hover:bg-gray-200 focus:bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
                      placeholder="Введите текущий пароль"
                      required
                    />
                  </div>
                </div>

                {/* Новый пароль */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Новый пароль
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="password"
                      name="newPassword"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      className="w-full pl-12 pr-4 py-3 bg-gray-100 border-0 hover:bg-gray-200 focus:bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
                      placeholder="Введите новый пароль"
                      required
                      minLength="6"
                    />
                  </div>
                </div>

                {/* Подтверждение пароля */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Подтвердите новый пароль
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="password"
                      name="confirmPassword"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      className="w-full pl-12 pr-4 py-3 bg-gray-100 border-0 hover:bg-gray-200 focus:bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
                      placeholder="Повторите новый пароль"
                      required
                      minLength="6"
                    />
                  </div>
                </div>

                {/* Кнопка сохранения */}
                <div className="text-center mt-8">
                  <button
                    type="submit"
                    disabled={passwordLoading}
                    className="px-12 py-3 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 disabled:bg-orange-300 text-white font-medium transition-all duration-200 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95"
                  >
                    {passwordLoading ? 'Сохранение...' : 'Изменить пароль'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* История заказов */}
          {activeTab === 'history' && (
            <div className="bg-white">
              <h1 className="text-2xl font-bold text-gray-900 mb-8 text-center tracking-wide">ИСТОРИЯ ЗАКАЗОВ</h1>
              
              {cart.length === 0 ? (
                <div className="text-center py-16">
                  <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">У вас пока нет заказов</h3>
                  <p className="text-gray-500 mb-6">Добавьте товары в корзину, чтобы они появились здесь</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-blue-100 text-sm">Всего товаров</p>
                          <p className="text-2xl font-bold">{cart.length}</p>
                        </div>
                        <Package className="w-8 h-8 text-blue-200" />
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-green-100 text-sm">Общее количество</p>
                          <p className="text-2xl font-bold">{getTotalCartItems()}</p>
                        </div>
                        <TrendingUp className="w-8 h-8 text-green-200" />
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-orange-100 text-sm">Общая стоимость</p>
                          <p className="text-2xl font-bold">{formatPrice(getTotalCartPrice())}</p>
                        </div>
                        <CreditCard className="w-8 h-8 text-orange-200" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {cart.map(item => (
                      <ProductCard key={item.id} item={item} isCart={true} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Список желаний */}
          {activeTab === 'wishlist' && (
            <div className="bg-white">
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold text-gray-900 tracking-wide">СПИСОК ЖЕЛАНИЙ</h1>
                <button
                  onClick={() => {
                    const testIds = [1, 2, 20, 30, 40];
                    setFavorites(testIds);
                  }}
                  className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  Добавить тестовые товары
                </button>
              </div>

              {wishlistItems.length === 0 ? (
                <div className="text-center py-16">
                  <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">Ваш список желаний пуст</h3>
                  <p className="text-gray-500 mb-6">Добавляйте товары в избранное, нажимая на ❤️</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wishlistItems.map(item => (
                    <ProductCard 
                      key={item.id} 
                      item={item} 
                      isCart={false} 
                      onToggleFavorite={toggleFavorite}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <Contact/>

      <SuccessModal />
    </div>
  );
};

export default ProfilePage;