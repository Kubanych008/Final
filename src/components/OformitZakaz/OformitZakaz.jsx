import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import InterF from '../Interfeis/InterF'
import Contact from '../contact/Contact'
// Хук для работы с localStorage
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  };

  return [storedValue, setValue];
};

const BicycleOrderForm = () => {
  const [cartItems, setCartItems] = useLocalStorage('cart', [
    { id: 1, name: 'Горный велосипед Trek X-Caliber 7', price: 85000, quantity: 2, image: 'https://via.placeholder.com/60x60' },
    { id: 2, name: 'Шлем защитный Bell Super', price: 8500, quantity: 1, image: 'https://via.placeholder.com/60x60' }
  ]);
  const [notification, setNotification] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Состояние формы
  const [orderForm, setOrderForm] = useState({
    name: '',
    surname: '',
    phone: '',
    email: '',
    address: '',
    comment: '',
    deliveryMethod: 'courier',
    paymentMethod: 'cash',
  });

  // Показать уведомление
  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Обработка изменения полей формы
  const handleInputChange = (field, value) => {
    setOrderForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Подсчет общего количества товаров
  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  // Подсчет общей стоимости
  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  // Форматирование цены
  const formatPrice = (price) => {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
  };

  // Обработка отправки заказа
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Валидация обязательных полей
    if (!orderForm.name.trim()) {
      showNotification('Введите имя', 'error');
      return;
    }
    
    if (!orderForm.phone.trim()) {
      showNotification('Введите номер телефона', 'error');
      return;
    }

    if (orderForm.deliveryMethod === 'courier' && !orderForm.address.trim()) {
      showNotification('Введите адрес доставки', 'error');
      return;
    }

    // Анимация отправки
    setIsSubmitting(true);
    
    // Имитация отправки заказа
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setShowSuccessModal(true);
    
    // Очищаем корзину после успешного оформления заказа
    setTimeout(() => {
      setCartItems([]);
    }, 2000);
    
    console.log('Order submitted:', { orderForm, cartItems, total: getCartTotal() });
  };

  if (cartItems.length === 0 && !showSuccessModal) {
    return (
      <div>
       <div><InterF/></div>
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <div className="text-6xl mb-4 animate-bounce">🛒</div>
          <h2 className="text-2xl font-semibold text-gray-600 mb-4">
            Корзина пуста
          </h2>
          <p className="text-gray-500 mb-8">
            Добавьте товары в корзину, чтобы оформить заказ
          </p>
         <button
  onClick={() => window.history.back()}
  className="relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-black transition-all duration-300 bg-gradient-to-r from-orange-500 to-orange-600 border border-transparent rounded-xl shadow-lg hover:from-orange-600 hover:to-orange-700 hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-4 focus:ring-orange-300 active:scale-95 group overflow-hidden"
>
  <span className="absolute inset-0 w-full h-full transition duration-300 ease-out transform translate-x-1 translate-y-1 bg-orange-700 group-hover:translate-x-0 group-hover:translate-y-0"></span>
  <span className="absolute inset-0 w-full h-full bg-white border border-orange-600 group-hover:bg-orange-50"></span>
  <span className="relative flex items-center">
    <span className="text-2xl mr-3 animate-bounce">🛍️</span>
    <Link to="/velosipedy" className="text-orange-600 group-hover:text-orange-700 font-bold">
      Продолжить покупки
    </Link>
  </span>
</button>
        </div>
      </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <style >{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        
        * {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out;
        }
        
        .animate-slide-up {
          animation: slideUp 0.5s ease-out;
        }
        
        .animate-pulse-custom {
          animation: pulseCustom 2s infinite;
        }
        
        .animate-bounce-in {
          animation: bounceIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes pulseCustom {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        @keyframes bounceIn {
          0% { opacity: 0; transform: scale(0.3); }
          50% { opacity: 1; transform: scale(1.05); }
          70% { transform: scale(0.9); }
          100% { opacity: 1; transform: scale(1); }
        }
        
        .input-field {
          transition: all 0.3s ease;
        }
        
        .input-field:focus {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(255, 152, 0, 0.15);
        }
        
        .radio-option {
          transition: all 0.2s ease;
        }
        
        .radio-option:hover {
          transform: translateX(4px);
          background-color: #fef7ed;
        }
        
        .section-card {
          transition: all 0.3s ease;
        }
        
        .section-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
        }
        
        .breadcrumb {
          animation: slideIn 0.5s ease-out;
        }
        
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>

      {/* Модальное окно успешного заказа */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-white rounded-lg max-w-sm w-full mx-4 relative animate-bounce-in">
            <button
              onClick={() => setShowSuccessModal(false)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-all duration-200"
            >
              ×
            </button>
            
            <div className="p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 leading-tight">
                ВАШ ЗАКАЗ<br />ПОДТВЕРЖДЁН
              </h2>
              
              <p className="text-gray-600 text-sm leading-relaxed mb-8">
                Заказ создан, мы ещё свяжемся. Статус заказа можно отследить в личном кабинете. По номеру заказа или проследить на почту которую вы указали. Заказ готов будет очень быстро. Спасибо.
              </p>
              <button
  onClick={() => {
    setShowSuccessModal(false);
    window.location.href = '/';
  }}
  className="relative w-full py-4 px-8 rounded-xl font-bold text-lg text-black transition-all duration-500 transform overflow-hidden group bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 hover:from-orange-600 hover:via-orange-700 hover:to-orange-800 hover:scale-105 hover:shadow-2xl active:scale-95 shadow-lg"
  style={{
    boxShadow: '0 10px 25px rgba(255, 152, 0, 0.4)'
  }}
>
  <span className="absolute inset-0 w-full h-full transition duration-300 ease-out transform translate-x-1 translate-y-1 bg-orange-800 group-hover:translate-x-0 group-hover:translate-y-0 rounded-xl"></span>
  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-orange-400 to-orange-600 border border-orange-500 group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-orange-700 rounded-xl"></span>
  
  <span className="relative flex items-center justify-center">
    <span className="mr-2 text-xl group-hover:animate-pulse">📦</span>
    Отслеживать заказ
  </span>
  
  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-30 transition-opacity duration-300">
    <div className="w-full h-full bg-gradient-to-r from-transparent via-orange-300 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
  </div>
  
  {/* Оранжевое свечение при hover */}
  <div className="absolute -inset-2 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 rounded-xl opacity-0 group-hover:opacity-60 blur-lg transition-all duration-500 -z-10"></div>
</button>
            </div>
          </div>
        </div>
      )}

      {/* Уведомления */}
      {notification && (
        <div className="fixed top-4 right-4 z-50 max-w-sm animate-slide-up">
          <div className={`px-6 py-3 rounded-lg shadow-lg text-white font-medium ${
            notification.type === 'success' ? 'bg-green-500' :
            notification.type === 'error' ? 'bg-red-500' :
            'bg-blue-500'
          }`}>
            {notification.message}
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Хлебные крошки */}
        <div className="mb-6 breadcrumb">
          <span className="text-sm text-gray-500">Главная / Оформление заказа</span>
        </div>

        {/* Заголовок */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-black">
            ОФОРМЛЕНИЕ ЗАКАЗА
          </h1>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* 1 ДЕТАЛИ ОПЛАТЫ */}
            <div className="bg-white rounded-lg shadow-sm border p-6 section-card animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <h2 className="text-lg font-bold mb-6 text-black">1 ДЕТАЛИ ОПЛАТЫ</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1 uppercase tracking-wide">
                    ИМЯ *
                  </label>
                  <input
                    type="text"
                    value={orderForm.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 input-field"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1 uppercase tracking-wide">
                    ФАМИЛИЯ
                  </label>
                  <input
                    type="text"
                    value={orderForm.surname}
                    onChange={(e) => handleInputChange('surname', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 input-field"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-600 mb-1 uppercase tracking-wide">
                  ТЕЛЕФОН *
                </label>
                <input
                  type="tel"
                  value={orderForm.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 input-field"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-600 mb-1 uppercase tracking-wide">
                  EMAIL
                </label>
                <input
                  type="email"
                  value={orderForm.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 input-field"
                />
              </div>

              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-600 mb-1 uppercase tracking-wide">
                  АДРЕС
                </label>
                <textarea
                  value={orderForm.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 input-field"
                  rows="3"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1 uppercase tracking-wide">
                  КОММЕНТАРИЙ К ЗАКАЗУ
                </label>
                <textarea
                  value={orderForm.comment}
                  onChange={(e) => handleInputChange('comment', e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 input-field"
                  rows="3"
                />
              </div>
            </div>

            {/* 2 ДЕТАЛИ ДОСТАВКИ */}
            <div className="bg-white rounded-lg shadow-sm border p-6 section-card animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <h2 className="text-lg font-bold mb-6 text-black">2 ДЕТАЛИ ДОСТАВКИ</h2>
              
              {/* Способ доставки */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-black mb-4">Способ доставки</h3>
                
                <div className="space-y-3">
                  <label className="flex items-center p-3 rounded-lg radio-option cursor-pointer">
                    <input
                      type="radio"
                      name="delivery"
                      value="courier"
                      checked={orderForm.deliveryMethod === 'courier'}
                      onChange={(e) => handleInputChange('deliveryMethod', e.target.value)}
                      className="w-4 h-4 text-orange-500 focus:ring-orange-500"
                    />
                    <span className="ml-3 text-sm font-medium">Курьерская доставка</span>
                  </label>

                  <label className="flex items-center p-3 rounded-lg radio-option cursor-pointer">
                    <input
                      type="radio"
                      name="delivery"
                      value="pickup"
                      checked={orderForm.deliveryMethod === 'pickup'}
                      onChange={(e) => handleInputChange('deliveryMethod', e.target.value)}
                      className="w-4 h-4 text-orange-500 focus:ring-orange-500"
                    />
                    <span className="ml-3 text-sm font-medium">Самовывоз</span>
                  </label>

                  <label className="flex items-center p-3 rounded-lg radio-option cursor-pointer">
                    <input
                      type="radio"
                      name="delivery"
                      value="express"
                      checked={orderForm.deliveryMethod === 'express'}
                      onChange={(e) => handleInputChange('deliveryMethod', e.target.value)}
                      className="w-4 h-4 text-orange-500 focus:ring-orange-500"
                    />
                    <span className="ml-3 text-sm font-medium">Экспресс доставка</span>
                  </label>
                </div>
              </div>

              {/* Способ оплаты */}
              <div>
                <h3 className="text-sm font-semibold text-black mb-4">Способ оплаты</h3>
                
                <div className="space-y-3">
                  <label className="flex items-center p-3 rounded-lg radio-option cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      value="cash"
                      checked={orderForm.paymentMethod === 'cash'}
                      onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                      className="w-4 h-4 text-orange-500 focus:ring-orange-500"
                    />
                    <span className="ml-3 text-sm font-medium">Оплата наличными, на карту</span>
                  </label>

                  <label className="flex items-center p-3 rounded-lg radio-option cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={orderForm.paymentMethod === 'card'}
                      onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                      className="w-4 h-4 text-orange-500 focus:ring-orange-500"
                    />
                    <span className="ml-3 text-sm font-medium">Оплата картой курьеру</span>
                  </label>

                  <label className="flex items-center p-3 rounded-lg radio-option cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      value="online"
                      checked={orderForm.paymentMethod === 'online'}
                      onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                      className="w-4 h-4 text-orange-500 focus:ring-orange-500"
                    />
                    <span className="ml-3 text-sm font-medium">Оплата курьеру наличными</span>
                  </label>

                  <label className="flex items-center p-3 rounded-lg radio-option cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      value="shop"
                      checked={orderForm.paymentMethod === 'shop'}
                      onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                      className="w-4 h-4 text-orange-500 focus:ring-orange-500"
                    />
                    <span className="ml-3 text-sm font-medium">Оплата в магазине</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* 3 ВАШ ЗАКАЗ */}
          <div className="bg-white rounded-lg shadow-sm border p-6 section-card animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <h2 className="text-lg font-bold mb-6 text-black">3 ВАШ ЗАКАЗ</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Информация о доставке */}
              <div>
                <div className="mb-4">
                  <div className="text-orange-500 font-semibold mb-2">
                    Курьерская доставка
                  </div>
                  <div className="text-sm text-gray-700 space-y-1">
                    <p><strong>Адрес:</strong> г. Москва, ул. Некрасова, д. 13, кв. 45</p>
                    <p><strong>Имя:</strong> Андрей Борис</p>
                    <p><strong>Телефон:</strong> 8 999 999 99 99</p>
                    <p><strong>Email:</strong> pochta@gmail.ru</p>
                  </div>
                </div>
              </div>

              {/* Итого по заказу */}
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-white border-gray-200">
                  <span className="font-medium">Итого {getTotalItems()} товара</span>
                  <span className="text-xl font-bold text-black">{formatPrice(getCartTotal())}</span>
                </div>
                
                <button
  type="submit"
  disabled={isSubmitting}
  className={`relative w-full py-4 px-8 rounded-xl font-bold text-lg text-black transition-all duration-500 transform overflow-hidden group ${
    isSubmitting 
      ? 'bg-gray-400 cursor-not-allowed scale-95' 
      : 'bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 hover:from-orange-600 hover:via-orange-700 hover:to-orange-800 hover:scale-105 hover:shadow-2xl active:scale-95 shadow-lg'
  }`}
  style={{
    boxShadow: isSubmitting ? 'none' : '0 10px 25px rgba(255, 152, 0, 0.4)'
  }}
>
  {!isSubmitting && (
    <>
      <span className="absolute inset-0 w-full h-full transition duration-300 ease-out transform translate-x-1 translate-y-1 bg-orange-800 group-hover:translate-x-0 group-hover:translate-y-0 rounded-xl"></span>
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-orange-400 to-orange-600 border border-orange-500 group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-orange-700 rounded-xl"></span>
    </>
  )}
  
  <span className="relative flex items-center justify-center">
    {isSubmitting ? (
      <div className="flex items-center">
        <div className="animate-spin rounded-full h-6 w-6 border-3 border-white border-t-transparent mr-3"></div>
        <span className="text-white font-medium">Обработка заказа...</span>
      </div>
    ) : (
      <>
        <span className="mr-2 text-xl group-hover:animate-bounce">🚀</span>
        Подтвердить заказ
      </>
    )}
  </span>
  
  {!isSubmitting && (
    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-20 transition-opacity duration-300">
      <div className="w-full h-full bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
    </div>
  )}
</button>
                
                <p className="text-xs text-gray-500 text-center leading-relaxed">
                  Нажимая кнопку заказа, вы принимаете условия пользовательского соглашения и даете согласие на обработку персональных данных в соответствии с Политикой конфиденциальности
                </p>
              </div>
            </div>
          </div>
        </form>

        {/* Товары в заказе */}
        {cartItems.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm border p-6 mt-6 section-card animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <h3 className="text-lg font-bold mb-6 text-black">Товары в заказе</h3>
            <div className="space-y-4">
              {cartItems.map((item, index) => (
                <div 
                  key={item.id} 
                  className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all duration-300"
                  style={{ animationDelay: `${0.1 * index}s` }}
                >
                  <img 
                    src={item.image || `https://via.placeholder.com/60x60?text=${encodeURIComponent(item.name || 'Товар')}`}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800">{item.name}</h4>
                    <p className="text-sm text-gray-600">Количество: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-lg">{formatPrice(item.price * item.quantity)}</div>
                    <div className="text-sm text-gray-500">{formatPrice(item.price)} за шт.</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Contact/>
    </div>
  );
};

export default BicycleOrderForm;