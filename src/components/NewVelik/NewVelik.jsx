import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import img1 from '../../assets/image 23 (1).png';
import img2 from '../../assets/image 23 (3).png';
import img3 from '../../assets/image 23 (4).png';
// Генерируем изображения для демонстрации
const generateBikeImage = (id) => `keys/bike-${id}?prompt=${encodeURIComponent(`Professional road bike ${id}, high quality, white background, side view`)}`;

const bikesData = [
  {
    id: 1,
    nameKey: 'bikes.1.name',
    price: 68499,
    originalPrice: null,
    country: 'IT',
    countryNameKey: 'bikes.countries.IT',
    image: img1,
    inStock: true,
    specs: {
      sizes: ['S', 'M', 'L', 'XL'],
      colorsKeys: ['bikes.colors.green_white', 'bikes.colors.black_red'],
    },
  },
  {
    id: 2,
    nameKey: 'bikes.2.name',
    price: 649999,
    originalPrice: 799999,
    country: 'US',
    countryNameKey: 'bikes.countries.US',
    image: img2,
    inStock: true,
    specs: {
      sizes: ['49', '52', '54', '56', '58'],
      colorsKeys: ['bikes.colors.black_matte', 'bikes.colors.pearl_white'],
    },
  },
  {
    id: 3,
    nameKey: 'bikes.3.name',
    price: 849999,
    originalPrice: null,
    country: 'US',
    countryNameKey: 'bikes.countries.US',
    image: img3,
    inStock: true,
    specs: {
      sizes: ['50', '52', '54', '56', '58', '60'],
      colorsKeys: ['bikes.colors.black_white', 'bikes.colors.blue_metallic'],
    },
  },
];

// Создаем большой список из 12 элементов (4 страницы по 3)
const bikes = [
  ...bikesData,
  ...bikesData.map(bike => ({ ...bike, id: bike.id + 3 })),
  ...bikesData.map(bike => ({ ...bike, id: bike.id + 6 })),
  ...bikesData.map(bike => ({ ...bike, id: bike.id + 9 })),
];

const getCountryFlag = (code) => {
  const flags = { IT: '🇮🇹', US: '🇺🇸' };
  return flags[code] || '🏳️';
};

const formatPrice = (price) => new Intl.NumberFormat('ru-RU').format(price);

const BikesCatalog = () => {
  const { t, ready } = useTranslation();
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedBikeId, setSelectedBikeId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false);

  const itemsPerPage = isMobile ? 1 : 3;
  const totalPages = Math.ceil(bikes.length / itemsPerPage);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setCurrentPage(0);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    
    if (isModalOpen) {
      setIsModalVisible(true);
      document.body.style.overflow = 'hidden';
    } else {
      const timer = setTimeout(() => {
        setIsModalVisible(false);
        document.body.style.overflow = 'auto';
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isModalOpen]);

  const openModal = (id) => {
    setSelectedBikeId(id);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const currentBikes = bikes.slice(currentPage * itemsPerPage, currentPage * itemsPerPage + itemsPerPage);
  const selectedBike = selectedBikeId ? bikes.find(b => b.id === selectedBikeId) : null;
  
  // Получаем правильный ID для переводов (1, 2, или 3)
  const getTranslationId = (bikeId) => {
    return ((bikeId - 1) % 3) + 1;
  };

  const selectedBikeTrans = selectedBike && ready ? t(`bikes.${getTranslationId(selectedBike.id)}`, { returnObjects: true }) : null;

  const prevPage = () => setCurrentPage(prev => (prev === 0 ? totalPages - 1 : prev - 1));
  const nextPage = () => setCurrentPage(prev => (prev === totalPages - 1 ? 0 : prev + 1));

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 relative">
        <h1 className="text-4xl font-bold mb-12 animate-fadeInDown">{t('bikes.title', 'Новинки')}</h1>

        {/* Навигационные кнопки */}
        <button
          onClick={prevPage}
          aria-label={t('bikes.prevPage')}
          className={`absolute left-0 top-1/2 -translate-y-1/2 p-3 bg-white rounded-full shadow hover:bg-gray-100 transition z-10
            ${!isMobile ? 'hidden sm:flex' : ''}`}
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={nextPage}
          aria-label={t('bikes.nextPage')}
          className={`absolute right-0 top-1/2 -translate-y-1/2 p-3 bg-white rounded-full shadow hover:bg-gray-100 transition z-10
            ${!isMobile ? 'hidden sm:flex' : ''}`}
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Слайдер с карточками */}
        <div className={`grid gap-8 ${isMobile ? 'grid-cols-1' : 'grid-cols-3'}`}>
          {currentBikes.map((bike, i) => {
            const translationId = getTranslationId(bike.id);
            const bikeTrans = ready ? t(`bikes.${translationId}`, { returnObjects: true }) : null;
            
            return (
              <div
                key={bike.id}
                tabIndex={0}
                role="button"
                onClick={() => openModal(bike.id)}
                onKeyDown={e => e.key === 'Enter' && openModal(bike.id)}
                className="bg-white rounded-lg shadow-md p-5 cursor-pointer hover:shadow-lg transition animate-slideInUp"
                style={{ animationDelay: `${i * 150}ms` }}
              >
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{getCountryFlag(bike.country)}</span>
                    <span className="text-sm text-gray-600">{t(bike.countryNameKey)}</span>
                  </div>
                  {bike.originalPrice && (
                    <span className="bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold select-none">
                      {t('bikes.discount')}
                    </span>
                  )}
                </div>

                <img
                  src={bike.image}
                  alt={bikeTrans?.name || `Bike ${bike.id}`}
                  className="h-56 w-full object-contain mb-4"
                />

                <h3 className="text-lg font-semibold mb-2">{bikeTrans?.name || `Bike ${bike.id}`}</h3>

                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-gray-800">{formatPrice(bike.price)} ₽</span>
                  {bike.originalPrice && (
                    <span className="line-through text-gray-400">{formatPrice(bike.originalPrice)} ₽</span>
                  )}
                </div>

                <div className="mt-3">
                  {bike.inStock ? (
                    <span className="text-green-600 font-medium">✓ {t('bikes.inStock')}</span>
                  ) : (
                    <span className="text-red-600 font-medium">✗ {t('bikes.outOfStock')}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Модальное окно с деталями */}
        {isModalVisible && selectedBike && selectedBikeTrans && (
          <div
            className={`fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-6 z-50 transition-opacity duration-300
              ${isModalOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            onClick={closeModal}
            aria-modal="true"
            role="dialog"
            aria-labelledby="modal-title"
            aria-describedby="modal-description"
          >
            <div
              className={`bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 relative transform transition-transform duration-300
                ${isModalOpen ? 'scale-100' : 'scale-95'}`}
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                aria-label={t('bikes.closeModal')}
                className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 text-3xl font-bold focus:outline-none"
              >
                <X />
              </button>

              <h2 id="modal-title" className="text-2xl font-bold mb-4">{selectedBikeTrans.name}</h2>

              <img
                src={selectedBike.image}
                alt={selectedBikeTrans.name}
                className="w-full h-64 object-contain mb-6"
              />

              <div className="mb-6 flex items-center gap-4">
                <div className="text-3xl font-bold text-gray-800">
                  {formatPrice(selectedBike.price)} ₽
                </div>
                {selectedBike.originalPrice && (
                  <div className="line-through text-gray-400 text-xl">
                    {formatPrice(selectedBike.originalPrice)} ₽
                  </div>
                )}
              </div>

              <div className="mb-6">
                <h3 className="font-semibold mb-2">{t('bikes.specs')}</h3>
                <ul className="list-disc list-inside text-gray-700">
                  <li><b>{t('bikes.frame')}:</b> {selectedBikeTrans.frame}</li>
                  <li><b>{t('bikes.weight')}:</b> {selectedBikeTrans.weight}</li>
                  <li><b>{t('bikes.groupset')}:</b> {selectedBikeTrans.groupset}</li>
                  <li><b>{t('bikes.wheels')}:</b> {selectedBikeTrans.wheels}</li>
                  <li><b>{t('bikes.brakes')}:</b> {selectedBikeTrans.brakes}</li>
                  <li><b>{t('bikes.warranty')}:</b> {selectedBikeTrans.warranty}</li>
                </ul>
              </div>

              <div className="mb-4">
                <h4 className="font-semibold mb-2">{t('bikes.sizes')}</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedBike.specs.sizes.map(size => (
                    <span
                      key={size}
                      className="px-3 py-1 border rounded text-sm text-gray-700"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              </div>


            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInDown {
          animation: fadeInDown 0.8s ease-out forwards;
        }
        .animate-slideInUp {
          animation: slideInUp 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default BikesCatalog;