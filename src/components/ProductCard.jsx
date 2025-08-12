import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import img1 from '../assets/image 23.png'
import img2 from '../assets/image 23 (1).png'
import img3 from '../assets/image 23 (2).png'
import img4 from '../assets/image 23 (3).png'
import img5 from '../assets/image 23 (4).png'
import img6 from '../assets/image 23 (5).png'
import img7 from '../assets/image 23 (6).png'
import img8 from '../assets/image 23 (7).png'
import img9 from '../assets/image 23 (8).png'
import img10 from '../assets/Rectangle 166 (5).png'
import img11 from '../assets/Rectangle 165.png'
// Функция для безопасного использования хранилища
const useStoredState = (key, initialValue) => {
  if (typeof hatch !== 'undefined' && hatch.useStoredState) {
    return hatch.useStoredState(key, initialValue);
  }
  
  // ИСПРАВЛЕНО! Теперь корректно работает с localStorage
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

const BikeStore = () => {
  // Состояния (используем тот же ключ 'cart', что и в левом компоненте)
  const [favorites, setFavorites] = useStoredState('favorites', []);
  const [cart, setCart] = useStoredState('cart', []);
  const [currentView, setCurrentView] = useState('catalog'); // 'catalog', 'cart', 'favorites'
  const [priceRange, setPriceRange] = useState([0, 150000]);
  const [selectedBrands, setSelectedBrands] = useState(['BMC']);
  const [selectedMaterials, setSelectedMaterials] = useState(['Карбон']);
  const [showAllBrands, setShowAllBrands] = useState(false);
  const [showAllMaterials, setShowAllMaterials] = useState(false);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [onlyInStock, setOnlyInStock] = useState(true);
  const [selectedBike, setSelectedBike] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [notification, setNotification] = useState(null);
  const [viewType, setViewType] = useState('grid');
  const [selectedSize, setSelectedSize] = useState('');

  const totalPages = 6;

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
  image: images[index % images.length], // <-- вот тут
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

  // Все велосипеды
  const allBikes = [
    ...baseBikes,
    ...generateBikesForPage(currentPage)
  ];

  // Фильтрация велосипедов
  const bikes = allBikes.filter(bike => {
    if (bike.page !== currentPage) return false;
    if (bike.price < priceRange[0] || bike.price > priceRange[1]) return false;
    if (onlyInStock && !bike.inStock) return false;
    return true;
  });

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

  const updateCartQuantity = (bikeId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(bikeId);
      return;
    }
    setCart(cart.map(item => 
      item.id === bikeId 
        ? { ...item, quantity: newQuantity }
        : item
    ));
  };

  const removeFromCart = (bikeId) => {
    const bike = cart.find(item => item.id === bikeId);
    setCart(cart.filter(item => item.id !== bikeId));
    setNotification({
      type: 'cart_remove',
      message: `"${bike?.name}" удален из корзины`
    });
  };

  const clearCart = () => {
    setCart([]);
    setNotification({
      type: 'cart_clear',
      message: 'Корзина очищена'
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const brands = [
    { name: 'Bianci', count: 121 },
    { name: 'BMC', count: 114 },
    { name: 'Goldline', count: 98 },
    { name: 'Cipollini', count: 87 },
    { name: 'Colnago', count: 76 }
  ];

  const materials = [
    { name: 'Алюминий', count: 156 },
    { name: 'Карбон', count: 142 },
    { name: 'Сталь', count: 94 }
  ];

  const colors = [
    '#20B2AA', '#98FB98', '#8FBC8F', '#4682B4', '#1E90FF',
    '#FFFF00', '#32CD32', '#FFD700', '#FF6347', '#DC143C',
    '#00FF00', '#000000', '#FFA500', '#800080', '#FFB6C1',
    '#808080', '#696969', '#0000FF', '#2F4F4F', '#8A2BE2',
    '#000000'
  ];

  // Компонент карточки велосипеда
  const BikeCard = ({ bike, showRemoveButton = false, onRemove }) => (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 ${
      viewType === 'list' ? 'flex' : ''
    }`}>
      <div className={`relative group cursor-pointer ${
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
          className="absolute top-3 right-12 p-2 rounded-full bg-white shadow-md hover:bg-gray-50 transition-colors opacity-0 group-hover:opacity-100"
        >
          <svg 
            className={`w-4 h-4 ${favorites.includes(bike.id) ? 'text-red-500 fill-current' : 'text-gray-400'}`}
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
            <span className="font-bold text-base sm:text-lg text-orange-600">{formatPrice(bike.price)}</span>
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
                      ? 'bg-orange-500 text-white border-orange-500 transform scale-105 shadow-md' 
                      : 'border-gray-300 text-gray-600 hover:border-orange-500 hover:text-orange-500 hover:bg-orange-50'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          {!showRemoveButton ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCart(bike);
              }}
              disabled={!bike.inStock}
              className="flex-1 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-black py-2 sm:py-3 px-3 sm:px-4 rounded-lg font-medium transition-all duration-300 text-sm sm:text-base transform hover:scale-105 shadow-md hover:shadow-lg"
            >
              {bike.inStock ? '🛒 В КОРЗИНУ' : '❌ НЕТ В НАЛИЧИИ'}
            </button>
          ) : (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemove && onRemove(bike.id);
              }}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 sm:py-3 px-3 sm:px-4 rounded-lg font-medium transition-all duration-300 text-sm sm:text-base transform hover:scale-105 shadow-md hover:shadow-lg"
            >
              🗑️ УДАЛИТЬ
            </button>
          )}
        </div>
      </div>
    </div>
  );

  // Компонент навигации
  const Navigation = () => (
    <div className="bg-white shadow-md sticky top-0 z-40">
    </div>
  );

  // Страница каталога
  const CatalogPage = () => (
    <>
      {/* Заголовок каталога */}
      <div className="bg-black text-white py-8 sm:py-12 md:py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent z-10"></div>
        <div className="container mx-auto relative z-20 ">
          <nav style={{
            marginLeft: 140
          }} className="text-sm mb-4 text-gray-300 ">
            <span>Главная / Велосипеды /<span style={{color: 'orange'}}>Горные велосипеды</span> </span>
          </nav>
          <h1 style={{
            marginLeft:135
          }} className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight ">ГОРНЫЕ ВЕЛОСИПЕДЫ</h1>
        </div>
        <div className="absolute right-0 top-0 w-full h-full opacity-99">
          <img 
            src={img10}
            alt="Bike parts"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Боковая панель с фильтрами */}
          <div className="w-full lg:w-1/4">
            <div className="bg-white rounded-lg p-4 sm:p-6 shadow-md mb-6">
              {/* Фильтр наличия */}
              <div className="mb-6">
                <label className="flex items-center text-sm">
                  <input
                    type="checkbox"
                    checked={onlyInStock}
                    onChange={(e) => setOnlyInStock(e.target.checked)}
                    className="mr-2"
                  />
                  Только в наличии
                </label>
              </div>

              {/* Ценовой диапазон */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3 flex items-center justify-between">
                  Цена
                  <span className="text-gray-400">▼</span>
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm">
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) => {
                        const value = Math.max(0, parseInt(e.target.value) || 0);
                        setPriceRange([Math.min(value, priceRange[1]), priceRange[1]]);
                      }}
                      className="w-20 px-2 py-1 border rounded text-center focus:border-orange-500 focus:outline-none"
                      min="0"
                      max={priceRange[1]}
                    />
                    <span>-</span>
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) => {
                        const value = Math.max(priceRange[0], parseInt(e.target.value) || 0);
                        setPriceRange([priceRange[0], Math.min(value, 150000)]);
                      }}
                      className="w-24 px-2 py-1 border rounded text-center focus:border-orange-500 focus:outline-none"
                      min={priceRange[0]}
                      max="150000"
                    />
                    <span>₽</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    <button
                      onClick={() => setPriceRange([0, 40000])}
                      className="px-2 py-1 text-xs border rounded hover:bg-orange-50 hover:border-orange-300 transition-colors"
                    >
                      до 40k
                    </button>
                    <button
                      onClick={() => setPriceRange([40000, 80000])}
                      className="px-2 py-1 text-xs border rounded hover:bg-orange-50 hover:border-orange-300 transition-colors"
                    >
                      40k-80k
                    </button>
                    <button
                      onClick={() => setPriceRange([80000, 120000])}
                      className="px-2 py-1 text-xs border rounded hover:bg-orange-50 hover:border-orange-300 transition-colors"
                    >
                      80k-120k
                    </button>
                    <button
                      onClick={() => setPriceRange([120000, 150000])}
                      className="px-2 py-1 text-xs border rounded hover:bg-orange-50 hover:border-orange-300 transition-colors"
                    >
                      120k+
                    </button>
                  </div>
                </div>
              </div>

              {/* Бренды */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3 flex items-center justify-between">
                  Бренд
                  <span className="text-gray-400">▼</span>
                </h3>
                <div className="space-y-2 text-sm">
                  {brands.slice(0, showAllBrands ? brands.length : 5).map((brand) => (
                    <label key={brand.name} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brand.name)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedBrands([...selectedBrands, brand.name]);
                            } else {
                              setSelectedBrands(selectedBrands.filter(b => b !== brand.name));
                            }
                          }}
                          className="mr-2 accent-orange-500"
                        />
                        {brand.name}
                      </div>
                      <span className="text-gray-400">{brand.count}</span>
                    </label>
                  ))}
                </div>
                <button 
                  onClick={() => setShowAllBrands(!showAllBrands)}
                  className="text-orange-500 text-sm mt-2 hover:text-orange-600 transition-colors"
                >
                  {showAllBrands ? 'СКРЫТЬ' : 'ПОКАЗАТЬ ЕЩЁ'}
                </button>
              </div>

              {/* Материалы */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3 flex items-center justify-between">
                  Материал рамы
                  <span className="text-gray-400">▼</span>
                </h3>
                <div className="space-y-2 text-sm">
                  {materials.map((material) => (
                    <label key={material.name} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedMaterials.includes(material.name)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedMaterials([...selectedMaterials, material.name]);
                            } else {
                              setSelectedMaterials(selectedMaterials.filter(m => m !== material.name));
                            }
                          }}
                          className="mr-2 accent-orange-500"
                        />
                        {material.name}
                      </div>
                      <span className="text-gray-400">{material.count}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Цвета */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3 flex items-center justify-between">
                  Цвет
                  <span className="text-gray-400">▼</span>
                </h3>
                <div className="grid grid-cols-7 gap-2">
                  {colors.map((color, index) => (
                    <button
                      key={index}
                      className="w-6 h-6 rounded-full border-2 border-gray-200 hover:border-orange-500 transition-colors"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Промо баннер */}
            <div className="bg-black text-white rounded-lg p-4 sm:p-6 relative overflow-hidden shadow-md">
              <div className="relative z-10">
                <div className="text-sm mb-2" style={{color: "gray"}}>Акция</div>
                <div className="text-3xl font-bold mb-2">СКИДКА</div>
                <div className="text-4xl font-bold text-orange-500 mb-2">20%</div>
                <div className="text-sm " style={{color: "orange"}}>НА ВСЮ</div>
                <div className="text-lg font-semibold " style={{color: "orange"}}>ЭКИПИРОВКУ</div>
              </div>
              <div className="absolute right-0 top-0 w-full h-full opacity-90">
                <img 
                  src={img11}
                  alt="Bike gear"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Основной контент */}
          <div className="w-full lg:w-3/4">
            {/* Сортировка и вид */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 gap-4">
              <div className="flex items-center gap-4 mb-4 sm:mb-0">
                <select className="px-3 py-2 border rounded-lg text-sm w-full sm:w-auto min-w-[200px] transition-all focus:border-orange-500 focus:outline-none">
                  <option>Сортировка от последнего</option>
                  <option>По цене (возрастанию)</option>
                  <option>По цене (убыванию)</option>
                  <option>По популярности</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setViewType('grid')}
                  className={`p-2 border rounded transition-colors ${
                    viewType === 'grid' ? 'bg-orange-500 text-white border-orange-500' : 'hover:bg-gray-50'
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
                    viewType === 'list' ? 'bg-orange-500 text-white border-orange-500' : 'hover:bg-gray-50'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="3" y="3" width="18" height="2"/>
                    <rect x="3" y="9" width="18" height="2"/>
                    <rect x="3" y="15" width="18" height="2"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Сетка товаров */}
            <div className={`mb-8 ${
              viewType === 'grid' 
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6' 
                : 'space-y-4'
            }`}>
              {bikes.map((bike) => (
                <BikeCard key={bike.id} bike={bike} />
              ))}
            </div>

            {/* Пагинация */}
            <div className="flex items-center justify-center gap-2">
              <button 
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-30 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              {[1, 2, 3, 4, 5, 6].map((page) => (
                <button 
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-2 rounded transition-all duration-300 ${
                    currentPage === page 
                      ? 'bg-orange-500 text-white transform scale-110 shadow-lg' 
                      : 'text-gray-600 hover:bg-gray-100 hover:scale-105'
                  }`}
                >
                  {page}
                </button>
              ))}
              
              <button 
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-30 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  // Страница избранного
  const FavoritesPage = () => (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-800">❤️ Избранное</h1>
        <div className="text-gray-600">
          {favorites.length} {favorites.length === 1 ? 'товар' : favorites.length < 5 ? 'товара' : 'товаров'}
        </div>
      </div>

      {favoriteBikes.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">💔</div>
          <h2 className="text-2xl font-semibold text-gray-600 mb-4">Список избранного пуст</h2>
          <p className="text-gray-500 mb-8">Добавьте велосипеды в избранное, чтобы быстро найти их позже</p>
          <button
            onClick={() => setCurrentView('catalog')}
            className="bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
          >
            🛍️ ПЕРЕЙТИ В КАТАЛОГ
          </button>
        </div>
      ) : (
        <div className={`${
          viewType === 'grid' 
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6' 
            : 'space-y-4'
        }`}>
          {favoriteBikes.map((bike) => (
            <BikeCard 
              key={bike.id} 
              bike={bike} 
              showRemoveButton={true}
              onRemove={toggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );

  // Страница корзины
  const CartPage = () => (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-800">🛒 Корзина</h1>
        {cart.length > 0 && (
          <button
            onClick={clearCart}
            className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
          >
            🗑️ ОЧИСТИТЬ КОРЗИНУ
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-2xl font-semibold text-gray-600 mb-4">Корзина пуста</h2>
          <p className="text-gray-500 mb-8">Добавьте велосипеды в корзину, чтобы оформить заказ</p>
          <button
            onClick={() => setCurrentView('catalog')}
            className="bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
          >
            🛍️ ПЕРЕЙТИ В КАТАЛОГ
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Список товаров в корзине */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="bg-white rounded-lg shadow-md p-6 flex gap-4">
                  <img 
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover bg-gray-50 rounded-lg flex-shrink-0"
                  />
                  
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">{item.name}</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="font-bold text-orange-600">{formatPrice(item.price)}</span>
                      {item.originalPrice && (
                        <span className="text-gray-400 line-through text-sm">
                          {formatPrice(item.originalPrice)}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-4">
                      {/* Счетчик количества */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-full bg-orange-500 hover:bg-orange-600 text-white flex items-center justify-center transition-colors"
                        >
                          +
                        </button>
                      </div>
                      
                      <div className="text-lg font-bold">
                        {formatPrice(item.price * item.quantity)}
                      </div>
                      
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="ml-auto p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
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
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h3 className="text-xl font-semibold mb-4">Итого</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span>Товары ({getTotalItems()}):</span>
                  <span>{formatPrice(getTotalPrice())}</span>
                </div>
                <div className="flex justify-between">
                  <span>Доставка:</span>
                  <span className="text-green-600">Бесплатно</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-xl font-bold">
                    <span>К оплате:</span>
                    <span className="text-orange-600">{formatPrice(getTotalPrice())}</span>
                  </div>
                </div>
              </div>

              <button className="w-full bg-green-500 hover:bg-green-600 text-white py-4 px-6 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg mb-4">
                💳 ОФОРМИТЬ ЗАКАЗ
              </button>

              <button
                onClick={() => setCurrentView('catalog')}
                className="w-full border border-orange-500 text-orange-500 hover:bg-orange-50 py-3 px-6 rounded-lg font-medium transition-all duration-300"
              >
               <Link to="/velosipedy"> 🛍️ ПРОДОЛЖИТЬ ПОКУПКИ</Link>
              </button>

              {/* Информация о доставке */}
              <div className="mt-6 p-4 bg-gray-50 rounded-lg text-sm">
                <h4 className="font-semibold mb-2">🚚 Доставка и оплата</h4>
                <ul className="space-y-1 text-gray-600">
                  <li>• Бесплатная доставка от 30 000 ₽</li>
                  <li>• Доставка по Москве 1-2 дня</li>
                  <li>• Оплата при получении</li>
                  <li>• Гарантия 2 года</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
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
            notification.type === 'cart_remove' || notification.type === 'cart_clear' ? 'bg-red-500' :
            'bg-green-500'
          }`}>
            {notification.message}
          </div>
        </div>
      )}

      {/* Навигация */}
      <Navigation />

      {/* Основной контент */}
      {currentView === 'catalog' && <CatalogPage />}
      {currentView === 'favorites' && <FavoritesPage />}
      {currentView === 'cart' && <CartPage />}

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
                      <div key={index} className="aspect-square bg-gray-100 rounded border-2 border-gray-200 hover:border-orange-500 cursor-pointer transition-colors">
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
                      <span className="text-3xl font-bold text-orange-500">{formatPrice(selectedBike.price)}</span>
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
                              ? 'bg-orange-500 text-white border-orange-500 transform scale-110 shadow-lg' 
                              : 'border-gray-300 text-gray-600 hover:border-orange-500 hover:text-orange-500 hover:bg-orange-50 hover:scale-105 hover:shadow-md'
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
                      className="flex-1 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-black py-3 px-6 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
                    >
                      {selectedBike.inStock ? '🛒 ДОБАВИТЬ В КОРЗИНУ' : '❌ НЕТ В НАЛИЧИИ'}
                    </button>
                    <button
                      onClick={() => toggleFavorite(selectedBike.id)}
                      className={`px-4 py-3 rounded-lg border-2 transition-all duration-300 transform hover:scale-105 ${
                        favorites.includes(selectedBike.id)
                          ? 'bg-red-50 border-red-500 text-red-500'
                          : 'border-gray-300 text-gray-600 hover:border-red-500 hover:text-red-500'
                      }`}
                    >
                      <svg 
                        className={`w-6 h-6 ${favorites.includes(selectedBike.id) ? 'fill-current' : ''}`}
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

      
    </div>
  );
};

export default BikeStore;