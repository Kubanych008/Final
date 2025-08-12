import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import InterF from './interfeis/InterF';
import { Link } from 'react-router-dom';
import Contact from './contact/Contact'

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

// Контекст корзины для всего приложения
export const CartContext = React.createContext();

// Провайдер корзины
export const CartProvider = ({ children }) => {
  // Используем ту же корзину, что и в BikeStore  
  const [cartItems, setCartItems] = useLocalStorage('cart', []);

  // Добавить товар в корзину
  const addToCart = (product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      // Если товар уже есть, увеличиваем количество
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      // Если товара нет, добавляем новый
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  // Получить количество товаров в корзине
  const getCartItemsCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  // Получить общую стоимость корзины
  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  // Обновить количество товара
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(id);
      return;
    }
    
    const updatedItems = cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedItems);
  };

  // Удалить товар из корзины
  const removeFromCart = (id) => {
    const updatedItems = cartItems.filter(item => item.id !== id);
    setCartItems(updatedItems);
  };

  // Очистить всю корзину
  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      getCartItemsCount,
      getCartTotal,
      updateQuantity,
      removeFromCart,
      clearCart
    }}>
      {children}
    </CartContext.Provider>
  );
};

// Хук для использования корзины
export const useCart = () => {
  const context = React.useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

// Компонент корзины БЕЗ использования useCart (чтобы избежать циклической зависимости)
const Cart = () => {
  const { t } = useTranslation();
  
  // Используем прямой доступ к localStorage, а не хук useCart
  const [cartItems, setCartItems] = useLocalStorage('cart', []);
  const [notification, setNotification] = useState(null);

  // Показать уведомление
  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Локальные функции для управления корзиной (дублируют логику из CartProvider)
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      const item = cartItems.find(item => item.id === id);
      const updatedItems = cartItems.filter(item => item.id !== id);
      setCartItems(updatedItems);
      showNotification(`${item?.name || 'Товар'} удален из корзины`, 'info');
      return;
    }
    
    const updatedItems = cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedItems);
  };

  const removeFromCart = (id) => {
    const item = cartItems.find(item => item.id === id);
    const updatedItems = cartItems.filter(item => item.id !== id);
    setCartItems(updatedItems);
    showNotification(`${item?.name || 'Товар'} удален из корзины`, 'info');
  };

  const clearCart = () => {
    setCartItems([]);
    showNotification('Корзина очищена', 'info');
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

  return (
    <div>
    <div>
      <InterF/>
    </div>
    <div className="container mx-auto px-4 py-8 min-h-screen bg-gray-50">
    
      {/* Уведомления */}
      {notification && (
        <div className="fixed top-4 right-4 z-50 max-w-sm">
          <div className={`px-6 py-3 rounded-lg shadow-lg text-white font-medium ${
            notification.type === 'success' ? 'bg-green-500' :
            notification.type === 'error' ? 'bg-red-500' :
            'bg-blue-500'
          }`}>
            {notification.message}
          </div>
        </div>
      )}

      {/* Заголовок корзины */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          🛒 {t('cart.title', 'Корзина')}
        </h1>
        {cartItems.length > 0 && (
          <button
            onClick={clearCart}
            className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
          >
            🗑️ {t('cart.clear', 'Очистить корзину')}
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        // Пустая корзина
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-2xl font-semibold text-gray-600 mb-4">
            {t('cart.empty', 'Корзина пуста')}
          </h2>
          <p className="text-gray-500 mb-8">
            {t('cart.emptyDescription', 'Добавьте товары в корзину, чтобы оформить заказ')}
          </p>
          <button
            onClick={() => window.history.back()}
            className="bg-blue-500 hover:bg-blue-600 text-white py-3 px-6 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
          >
            🛍️ {t('cart.continueShopping', 'Продолжить покупки')}
          </button>
        </div>
      ) : (
        // Корзина с товарами
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Список товаров в корзине */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white rounded-lg shadow-md p-6 flex gap-4">
                  {/* Изображение товара */}
                  <div className="flex-shrink-0">
                    <img 
                      src={item.image || `https://via.placeholder.com/100x100?text=${encodeURIComponent(item.name || 'Товар')}`}
                      alt={item.name}
                      className="w-24 h-24 object-cover bg-gray-50 rounded-lg"
                    />
                  </div>
                  
                  {/* Информация о товаре */}
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">{item.name}</h3>
                    
                    {/* Цена */}
                    <div className="flex items-center gap-2 mb-3">
                      <span className="font-bold text-blue-600">{formatPrice(item.price)}</span>
                      {item.originalPrice && item.originalPrice > item.price && (
                        <span className="text-gray-400 line-through text-sm">
                          {formatPrice(item.originalPrice)}
                        </span>
                      )}
                    </div>
                    
                    {/* Характеристики товара */}
                    {item.specifications && (
                      <div className="text-sm text-gray-600 mb-3">
                        {item.brand && <span className="mr-4">Бренд: {item.brand}</span>}
                        {item.size && <span className="mr-4">Размер: {item.size}</span>}
                        {item.color && <span>Цвет: {item.color}</span>}
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between">
                      {/* Счетчик количества */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-full bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center transition-colors"
                        >
                          +
                        </button>
                      </div>
                      
                      {/* Общая цена за товар */}
                      <div className="text-lg font-bold">
                        {formatPrice(item.price * item.quantity)}
                      </div>
                      
                      {/* Кнопка удаления */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Удалить товар"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Сводка заказа */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
              <h3 className="text-xl font-semibold mb-4">
                {t('cart.summary', 'Итого')}
              </h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span>{t('cart.items', 'Товары')} ({getTotalItems()}):</span>
                  <span>{formatPrice(getCartTotal())}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('cart.delivery', 'Доставка')}:</span>
                  <span className="text-green-600">
                    {t('cart.freeDelivery', 'Бесплатно')}
                  </span>
                </div>
                <hr />
                <div className="flex justify-between text-xl font-bold">
                  <span>{t('cart.total', 'К оплате')}:</span>
                  <span className="text-blue-600">{formatPrice(getCartTotal())}</span>
                </div>
              </div>

              {/* Кнопка оформления заказа */}
              <button 
                className="w-full bg-green-500 hover:bg-green-600 text-white py-4 px-6 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg mb-4"
                onClick={() => showNotification('Функция оформления заказа в разработке', 'info')}
              >
                 <Link to="/tradein">💳 {t('cart.checkout', 'Оформить заказ')}</Link>
              </button>

              {/* Кнопка продолжить покупки */}
              <button
                onClick={() => window.history.back()}
                className="w-full border border-blue-500 text-blue-500 hover:bg-blue-50 py-3 px-6 rounded-lg font-medium transition-all duration-300"
              >
              <Link to="/velosipedy"> 🛍️ ПРОДОЛЖИТЬ ПОКУПКИ</Link>
              </button>

              {/* Информация о доставке и гарантии */}
              <div className="mt-6 p-4 bg-gray-50 rounded-lg text-sm">
                <h4 className="font-semibold mb-2">
                  🚚 {t('cart.deliveryInfo', 'Доставка и оплата')}
                </h4>
                <ul className="space-y-1 text-gray-600">
                  <li>• {t('cart.freeDeliveryFrom', 'Бесплатная доставка от 30 000 ₽')}</li>
                  <li>• {t('cart.deliveryTime', 'Доставка по городу 1-2 дня')}</li>
                  <li>• {t('cart.paymentOnDelivery', 'Оплата при получении')}</li>
                  <li>• {t('cart.warranty', 'Гарантия 2 года')}</li>
                </ul>
              </div>

             
            </div>
          </div>
        </div>
      )}

      <Contact/>
    </div>
    </div>
  );
};

export default Cart;