import React, { useState, useEffect } from 'react';
import img1 from '../assets/image 23.png';
import img2 from '../assets/image 23 (1).png';
import img3 from '../assets/image 23 (2).png';
import img4 from '../assets/image 23 (3).png';
import img5 from '../assets/image 23 (4).png';
import img6 from '../assets/image 23 (5).png';
import img7 from '../assets/image 23 (6).png';
import img8 from '../assets/image 23 (7).png';
import img9 from '../assets/image 23 (8).png';
import InterF from './interfeis/InterF';
import Contact from './contact/Contact'

// Импорт изображений

// Функция для безопасного использования хранилища
const useStoredState = (key, initialValue) => {
  if (typeof hatch !== 'undefined' && hatch.useStoredState) {
    return hatch.useStoredState(key, initialValue);
  }
  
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

const FavoritesComponent = () => {
  // Состояния
  const [favorites, setFavorites] = useStoredState('favorites', []);
  const [cart, setCart] = useStoredState('cart', []);
  const [notification, setNotification] = useState(null);
  const [viewType, setViewType] = useState('grid');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedBike, setSelectedBike] = useState(null);

  // Показать уведомление на 3 секунды
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  // Генерация данных велосипедов
  const generateBikesForPage = (page) => {
    const baseIds = [20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160];
    const brands = ['Scott', 'Trek', 'Orbea', 'Look', 'BMC', 'Giant', 'Specialized', 'Cannondale', 'Santa Cruz', 'Merida'];
    const countries = ['ch', 'us', 'es', 'fr', 'it', 'de'];
    const models = [
      'Scale Elite Pro', 'Fuel EX Carbon', 'ALMA H10', 'Carbon Elite XT', 'Teamelite 01', 
      'TCR Advanced Pro', 'Epic Expert', 'F-Si Carbon World Cup', 'Scalpel Hi-MOD', 'Tarmac SL7'
    ];
    const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9];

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
        image: images[index % images.length],
        country: country,
        inStock: Math.random() > 0.15,
        onSale: hasDiscount,
        page: page,
        specifications: {
          frame: `${brand} ${Math.random() > 0.5 ? 'Carbon' : 'Aluminum'} Frame`,
          fork: Math.random() > 0.5 ? 'RockShox SID' : 'Fox 32 Float',
          groupset: `Shimano ${Math.random() > 0.5 ? 'XT' : 'SLX'} ${Math.floor(Math.random() * 3) + 10}s`,
          wheels: `${brand} Disc Wheels`,
          tires: `Maxxis ${Math.random() > 0.5 ? 'Ardent' : 'Rekon'} 29x2.25`,
          brakes: `Shimano ${Math.random() > 0.5 ? 'XT' : 'SLX'}`,
          weight: `${(11 + Math.random() * 4).toFixed(1)} кг`,
          sizes: ['S', 'M', 'L', 'XL', 'XXL']
        },
        description: `Высококачественный горный велосипед ${brand} ${model} ${year} для профессиональных райдеров и энтузиастов.`
      };
    });
  };

  // Базовые велосипеды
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
      page: 1,
      specifications: {
        frame: 'Карбон Look ZED',
        fork: 'Look ZED Carbon',
        groupset: 'Shimano XT M8100 12s',
        wheels: 'Mavic Crossmax Pro',
        tires: 'Maxxis Ardent 29x2.25',
        brakes: 'Shimano XT M8120',
        weight: '12.5 кг',
        sizes: ['S', 'M', 'L', 'XL', 'XXL']
      },
      description: 'Профессиональный горный велосипед Look 979 с карбоновой рамой и компонентами Shimano XT.'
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
      page: 1,
      specifications: {
        frame: 'Alpha Gold Aluminum',
        fork: 'Trek carbon road',
        groupset: 'Shimano Altus 9s',
        wheels: 'Bontrager Connection',
        tires: 'Bontrager H5 700x35c',
        brakes: 'Tektro HD-R280',
        weight: '13.2 кг',
        sizes: ['S', 'M', 'L', 'XL', 'XXL']
      },
      description: 'Универсальный гибридный велосипед Trek для города и легкого бездорожья.'
    }
  ];

  // Генерируем все велосипеды для всех страниц
  const allBikes = [
    ...baseBikes,
    ...generateBikesForPage(1),
    ...generateBikesForPage(2),
    ...generateBikesForPage(3),
    ...generateBikesForPage(4),
    ...generateBikesForPage(5),
    ...generateBikesForPage(6)
  ];

  // Получение избранных велосипедов
  const favoriteBikes = allBikes.filter(bike => favorites.includes(bike.id));

  const countryFlags = {
    'ch': '🇨🇭',
    'it': '🇮🇹', 
    'fr': '🇫🇷',
    'es': '🇪🇸',
    'us': '🇺🇸',
    'de': '🇩🇪'
  };

  // Функции для работы с избранным
  const toggleFavorite = (bikeId) => {
    const newFavorites = favorites.includes(bikeId) 
      ? favorites.filter(id => id !== bikeId)
      : [...favorites, bikeId];
    setFavorites(newFavorites);
    
    const bike = allBikes.find(b => b.id === bikeId);
    if (newFavorites.includes(bikeId)) {
      setNotification({
        type: 'favorite',
        message: `${bike?.name} добавлен в избранное! ❤️`
      });
    } else {
      setNotification({
        type: 'unfavorite',
        message: `${bike?.name} удален из избранного`
      });
    }
  };

  const clearFavorites = () => {
    setFavorites([]);
    setNotification({
      type: 'unfavorite',
      message: 'Избранное очищено'
    });
  };

  // Функции для работы с корзиной
  const addToCart = (bike) => {
    const existingItem = cart.find(item => item.id === bike.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === bike.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
      setNotification({
        type: 'cart_update',
        message: `Количество "${bike.name}" увеличено в корзине! 🛒`
      });
    } else {
      setCart([...cart, { ...bike, quantity: 1 }]);
      setNotification({
        type: 'cart_add',
        message: `"${bike.name}" добавлен в корзину! 🛒`
      });
    }
  };

  const addAllToCart = () => {
    const availableBikes = favoriteBikes.filter(bike => bike.inStock);
    availableBikes.forEach(bike => addToCart(bike));
    setNotification({
      type: 'cart_add',
      message: `${availableBikes.length} товаров добавлено в корзину! 🛒`
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
  };

  // Компонент карточки велосипеда
  const BikeCard = ({ bike }) => (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 group ${
      viewType === 'list' ? 'flex' : ''
    }`}>
      
      <div className={`relative cursor-pointer ${
        viewType === 'list' ? 'w-48 flex-shrink-0' : ''
      }`} onClick={() => setSelectedBike(bike)}>
        <img 
          src={bike.image}
          alt={bike.name}
          className={`bg-gray-50 transition-transform group-hover:scale-105 object-cover ${
            viewType === 'list' ? 'w-full h-32' : 'w-full h-40 sm:h-48'
          }`}
        />
        
        <div className="absolute top-3 left-3">
          <span className="text-lg">{countryFlags[bike.country]}</span>
        </div>

        {bike.onSale && (
          <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
            Распродажа
          </div>
        )}

        <div className="absolute bottom-3 left-3">
          <span className={`text-xs px-2 py-1 rounded ${
            bike.inStock 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {bike.inStock ? 'В наличии' : 'Нет в наличии'}
          </span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(bike.id);
          }}
          className="absolute top-3 right-12 p-2 rounded-full bg-white shadow-md hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
          title="Удалить из избранного"
        >
          <svg 
            className="w-4 h-4 text-red-500 fill-current"
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      <div className={`p-3 sm:p-4 ${viewType === 'list' ? 'flex-1 flex flex-col justify-between' : ''}`}>
        <div>
          <h3 className="font-medium text-sm mb-2 line-clamp-2 min-h-[2.5rem] leading-tight">{bike.name}</h3>
          
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className="font-bold text-base sm:text-lg text-red-600">{formatPrice(bike.price)}</span>
            {bike.originalPrice && (
              <span className="text-gray-400 line-through text-xs sm:text-sm">
                {formatPrice(bike.originalPrice)}
              </span>
            )}
          </div>

          <div className="mb-3">
            <div className="text-xs text-gray-600 mb-1">Размеры:</div>
            <div className="flex gap-1 flex-wrap">
              {bike.specifications.sizes.map((size) => (
                <button 
                  key={size}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSize(selectedSize === size ? '' : size);
                  }}
                  className={`px-2 py-1 text-xs border rounded transition-all duration-200 ${
                    selectedSize === size 
                      ? 'bg-red-500 text-white border-red-500 transform scale-105 shadow-md' 
                      : 'border-gray-300 text-gray-600 hover:border-red-500 hover:text-red-500 hover:bg-red-50'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(bike);
            }}
            disabled={!bike.inStock}
            className="flex-1 bg-red-500 hover:bg-red-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-2 sm:py-3 px-3 sm:px-4 rounded-lg font-medium transition-all duration-300 text-sm sm:text-base transform hover:scale-105 shadow-md hover:shadow-lg"
          >
            {bike.inStock ? '🛒 В КОРЗИНУ' : '❌ НЕТ В НАЛИЧИИ'}
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(bike.id);
            }}
            className="px-3 py-2 border-2 border-red-500 text-red-500 hover:bg-red-50 rounded-lg transition-all duration-300 transform hover:scale-105"
            title="Удалить из избранного"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Уведомления */}
      {notification && (
        <div className="fixed top-4 right-4 z-50 transition-all duration-300 ease-in-out">
          <div className={`px-6 py-3 rounded-lg shadow-lg text-white font-medium max-w-sm ${
            notification.type === 'favorite' ? 'bg-red-500' :
            notification.type === 'unfavorite' ? 'bg-gray-500' :
            'bg-green-500'
          }`}>
            {notification.message}
          </div>
        </div>
      )}

      {/* Заголовок */}
      <div><InterF/></div>
      <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <div> 
              <h1 className="text-4xl font-bold mb-2">❤️ Избранное</h1>
              <p className="text-red-100">
                {favorites.length} {favorites.length === 1 ? 'товар' : favorites.length < 5 ? 'товара' : 'товаров'} в вашем списке избранного
              </p>
            </div>
            <div className="text-6xl opacity-30">💝</div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Панель управления */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-semibold text-gray-800">Ваши избранные товары</h2>
            <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
              {favoriteBikes.length} товаров
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setViewType('grid')}
              className={`p-2 border rounded transition-colors ${
                viewType === 'grid' ? 'bg-red-500 text-white border-red-500' : 'hover:bg-gray-50'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="3" y="3" width="7" height="7"/>
                <rect x="14" y="3" width="7" height="7"/>
                <rect x="3" y="14" width="7" height="7"/>
                <rect x="14" y="14" width="7" height="7"/>
              </svg>
            </button>
            <button 
              onClick={() => setViewType('list')}
              className={`p-2 border rounded transition-colors ${
                viewType === 'list' ? 'bg-red-500 text-white border-red-500' : 'hover:bg-gray-50'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="2"/>
                <rect x="3" y="9" width="18" height="2"/>
                <rect x="3" y="15" width="18" height="2"/>
              </svg>
            </button>
            
            {favorites.length > 0 && (
              <button
                onClick={clearFavorites}
                className="bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg font-medium transition-all duration-300 transform hover:scale-105"
              >
                🗑️ Очистить избранное
              </button>
            )}
          </div>
        </div>

        {favoriteBikes.length === 0 ? (
          /* Пустое избранное */
          <div className="text-center py-16">
            <div className="text-8xl mb-6">💔</div>
            <h2 className="text-3xl font-semibold text-gray-600 mb-4">
              Список избранного пуст
            </h2>
            <p className="text-gray-500 mb-8 text-lg max-w-md mx-auto">
              Добавьте велосипеды в избранное, нажав на ❤️, чтобы быстро найти их позже
            </p>
            
            <button 
              onClick={() => window.history.back()}
              className="bg-red-500 hover:bg-red-600 text-white py-3 px-8 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
            >
              🛍️ Вернуться к покупкам
            </button>
          </div>
        ) : (
          /* Список избранных товаров */
          <>
            {/* Сетка избранных товаров */}
            <div className={`mb-8 ${
              viewType === 'grid' 
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6' 
                : 'space-y-4'
            }`}>
              {favoriteBikes.map((bike) => (
                <BikeCard key={bike.id} bike={bike} />
              ))}
            </div>

            {/* Статистика избранного */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                📊 Статистика избранного
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-500 mb-2">
                    {favoriteBikes.length}
                  </div>
                  <div className="text-gray-600">Товаров в избранном</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-500 mb-2">
                    {favoriteBikes.filter(bike => bike.inStock).length}
                  </div>
                  <div className="text-gray-600">Доступно к заказу</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-500 mb-2">
                    {formatPrice(favoriteBikes.reduce((sum, bike) => sum + bike.price, 0))}
                  </div>
                  <div className="text-gray-600">Общая стоимость</div>
                </div>
              </div>
            </div>

            {/* Кнопка "Добавить все в корзину" */}
            {favoriteBikes.filter(bike => bike.inStock).length > 0 && (
              <div className="text-center">
                <button
                  onClick={addAllToCart}
                  className="bg-green-500 hover:bg-green-600 text-white py-4 px-8 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
                >
                  🛒 Добавить все доступные в корзину ({favoriteBikes.filter(bike => bike.inStock).length} товаров)
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Модальное окно деталей велосипеда */}
      {selectedBike && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-2 sm:p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-semibold">{selectedBike.name}</h2>
              <button 
                onClick={() => setSelectedBike(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <div className="relative mb-4">
                    <img 
                      src={selectedBike.image}
                      alt={selectedBike.name}
                      className="w-full h-80 object-cover bg-gray-50 rounded-lg"
                    />
                    
                    <div className="absolute top-4 left-4">
                      <span className="text-2xl">{countryFlags[selectedBike.country]}</span>
                    </div>

                    {selectedBike.onSale && (
                      <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded text-sm font-semibold">
                        Распродажа
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {[1,2,3,4].map((_, index) => (
                      <div key={index} className="aspect-square bg-gray-100 rounded border-2 border-gray-200 hover:border-red-500 cursor-pointer transition-colors">
                        <img 
                          src={selectedBike.image}
                          alt={`${selectedBike.name} view ${index + 1}`}
                          className="w-full h-full object-cover p-2"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-3xl font-bold text-red-500">{formatPrice(selectedBike.price)}</span>
                      {selectedBike.originalPrice && (
                        <span className="text-xl text-gray-400 line-through">
                          {formatPrice(selectedBike.originalPrice)}
                        </span>
                      )}
                    </div>
                    <div className={`inline-block px-3 py-1 rounded text-sm font-medium ${
                      selectedBike.inStock 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {selectedBike.inStock ? 'В наличии' : 'Нет в наличии'}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="font-semibold mb-2">Описание</h3>
                    <p className="text-gray-600">{selectedBike.description}</p>
                  </div>

                  <div className="mb-6">
                    <h3 className="font-semibold mb-3">Характеристики</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Рама:</span>
                        <span className="font-medium">{selectedBike.specifications.frame}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Вилка:</span>
                        <span className="font-medium">{selectedBike.specifications.fork}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Групсет:</span>
                        <span className="font-medium">{selectedBike.specifications.groupset}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Вес:</span>
                        <span className="font-medium">{selectedBike.specifications.weight}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="font-semibold mb-3">Размеры</h3>
                    <div className="flex gap-2 flex-wrap">
                      {selectedBike.specifications.sizes.map((size) => (
                        <button 
                          key={size}
                          onClick={() => setSelectedSize(selectedSize === size ? '' : size)}
                          className={`px-4 py-2 border-2 rounded transition-all duration-300 ${
                            selectedSize === size 
                              ? 'bg-red-500 text-white border-red-500 transform scale-110 shadow-lg' 
                              : 'border-gray-300 text-gray-600 hover:border-red-500 hover:text-red-500 hover:bg-red-50 hover:scale-105 hover:shadow-md'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => {
                        addToCart(selectedBike);
                        setSelectedBike(null);
                      }}
                      disabled={!selectedBike.inStock}
                      className="flex-1 bg-red-500 hover:bg-red-600 disabled:bg-gray-300 text-white py-3 px-6 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
                    >
                      {selectedBike.inStock ? '🛒 ДОБАВИТЬ В КОРЗИНУ' : '❌ НЕТ В НАЛИЧИИ'}
                    </button>
                    <button
                      onClick={() => toggleFavorite(selectedBike.id)}
                      className="px-4 py-3 rounded-lg border-2 border-red-500 text-red-500 hover:bg-red-50 transition-all duration-300 transform hover:scale-105"
                    >
                      <svg 
                        className="w-6 h-6 fill-current"
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <Contact/>
    </div>
  );
};

export default FavoritesComponent;