import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import img1 from '../../assets/image 23 (13).png';
import img2 from '../../assets/image 23 (14).png';
import img3 from '../../assets/image 23 (15).png';
import { ChevronLeft, ChevronRight, X, Star } from 'lucide-react';

const productsData = [
  { id: 1, price: '1 800 ₽', image: img1, originalPrice: '2 200 ₽', discount: '18%', rating: 4.8, reviews: 124 },
  { id: 2, price: '2 400 ₽', image: img2, originalPrice: '2 800 ₽', discount: '14%', rating: 4.9, reviews: 89 },
  { id: 3, price: '3 200 ₽', image: img3, originalPrice: '3 800 ₽', discount: '16%', rating: 4.7, reviews: 156 },
  { id: 4, price: '4 500 ₽', image: img1, originalPrice: '5 200 ₽', discount: '13%', rating: 4.6, reviews: 203 },
  { id: 5, price: '8 900 ₽', image: img2, originalPrice: '10 500 ₽', discount: '15%', rating: 4.9, reviews: 87 },
  { id: 6, price: '3 600 ₽', image: img3, originalPrice: '4 100 ₽', discount: '12%', rating: 4.5, reviews: 156 },
  { id: 7, price: '12 800 ₽', image: img1, originalPrice: '15 000 ₽', discount: '15%', rating: 4.8, reviews: 92 },
  { id: 8, price: '5 400 ₽', image: img2, originalPrice: '6 200 ₽', discount: '13%', rating: 4.7, reviews: 134 },
  { id: 9, price: '7 200 ₽', image: img3, originalPrice: '8 500 ₽', discount: '15%', rating: 4.8, reviews: 76 },
  { id: 10, price: '6 800 ₽', image: img1, originalPrice: '7 900 ₽', discount: '14%', rating: 4.6, reviews: 167 },
  { id: 11, price: '2 900 ₽', image: img2, originalPrice: '3 400 ₽', discount: '15%', rating: 4.4, reviews: 213 },
  { id: 12, price: '4 100 ₽', image: img3, originalPrice: '4 800 ₽', discount: '15%', rating: 4.5, reviews: 98 }
];

const EquipmentShowcase = () => {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Определяем сколько показывать товаров на странице: 1 на мобиле, 3 на десктопе
  const itemsPerPage = isMobile ? 1 : 3;
  const totalPages = Math.ceil(productsData.length / itemsPerPage);

  useEffect(() => {
    // Обновляем флаг мобильности при ресайзе
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setCurrentPage(0); // сбрасываем страницу при смене ширины
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Модальное окно (как у тебя)
  useEffect(() => {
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
    setSelectedProductId(id);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  // Текущие товары для показа (слайдер/сетка)
  const currentProducts = productsData.slice(
    currentPage * itemsPerPage,
    currentPage * itemsPerPage + itemsPerPage
  );

  // Переводы выбранного товара
  const selectedProductTranslations = selectedProductId
    ? t(`products.${selectedProductId}`, { returnObjects: true })
    : null;

  // Обработка листания слайдера
  const prevPage = () => {
    setCurrentPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };
  const nextPage = () => {
    setCurrentPage((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 relative">
        {/* Заголовок */}
        <h1 className="text-4xl font-bold  mb-12 animate-fadeInDown">
          {t('equipment.title')}
        </h1>

        {/* Кнопки листания видны всегда, но на мобиле нужны, на десктопе можно скрыть */}
        <button
          onClick={prevPage}
          className={`absolute left-0 top-1/2 -translate-y-1/2 p-3 bg-white rounded-full shadow hover:bg-gray-100 transition z-10
            ${!isMobile ? 'hidden sm:flex' : ''}`}
          aria-label="Previous page"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={nextPage}
          className={`absolute right-0 top-1/2 -translate-y-1/2 p-3 bg-white rounded-full shadow hover:bg-gray-100 transition z-10
            ${!isMobile ? 'hidden sm:flex' : ''}`}
          aria-label="Next page"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Сетка или слайдер товаров */}
        <div className={`grid gap-8 ${isMobile ? 'grid-cols-1' : 'grid-cols-3'}`}>
          {currentProducts.map((product, index) => {
            const pTrans = t(`products.${product.id}`, { returnObjects: true });
            return (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-md p-5 cursor-pointer hover:shadow-lg transition animate-slideInUp"
                style={{ animationDelay: `${index * 150}ms` }}
                onClick={() => openModal(product.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && openModal(product.id)}
              >
                <div className="relative">
                  {product.discount && (
                    <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold select-none">
                      -{product.discount}
                    </div>
                  )}
                  <img
                    src={product.image}
                    alt={pTrans.name}
                    className="h-56 w-full object-contain mb-4"
                  />
                </div>
                <h3 className="text-lg font-semibold mb-2">{pTrans.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold">{product.price}</span>
                  {product.originalPrice && (
                    <span className="line-through text-gray-400">{product.originalPrice}</span>
                  )}
                </div>
                <div className="flex items-center mt-2">
                  <Star className="w-4 h-4 text-yellow-400 mr-1" />
                  <span>{product.rating}</span>
                  <span className="ml-2 text-gray-600">({product.reviews})</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Модальное окно */}
        {isModalVisible && selectedProductTranslations && (
          <div
            className={`fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-6 z-50 transition-opacity duration-300
              ${isModalOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
            `}
            onClick={closeModal}
            aria-modal="true"
            role="dialog"
            aria-labelledby="modal-title"
            aria-describedby="modal-description"
          >
            <div
              className={`bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 relative transform transition-transform duration-300
                ${isModalOpen ? 'scale-100' : 'scale-95'}
              `}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 text-3xl font-bold focus:outline-none"
                aria-label="Close modal"
              >
                <X />
              </button>

              <h2 id="modal-title" className="text-2xl font-bold mb-4">{t('modal.details')}</h2>
              <img
                src={productsData.find(p => p.id === selectedProductId).image}
                alt={selectedProductTranslations.name}
                className="w-full h-64 object-contain mb-6"
              />
              <h3 className="text-xl font-semibold mb-2">{selectedProductTranslations.name}</h3>

              <div className="mb-6">
                <span className="text-3xl font-bold">
                  {productsData.find(p => p.id === selectedProductId).price}
                </span>
                {productsData.find(p => p.id === selectedProductId).originalPrice && (
                  <span className="line-through text-gray-400 ml-3">
                    {productsData.find(p => p.id === selectedProductId).originalPrice}
                  </span>
                )}
              </div>

              <h4 className="font-semibold mb-2">{t('modal.description')}</h4>
              <p className="mb-4 text-gray-700">{selectedProductTranslations.description}</p>

              <h4 className="font-semibold mb-2">{t('modal.features')}</h4>
              <ul className="list-disc list-inside mb-6 text-gray-700">
                {selectedProductTranslations.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>

              <h4 className="font-semibold mb-2">{t('modal.colors')}</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProductTranslations.colors.map((color, idx) => (
                  <span
                    key={idx}
                    className="bg-gray-200 rounded-full px-3 py-1 text-sm select-none"
                    title={color}
                  >
                    {color}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* CSS-анимации */}
      <style >{`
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

export default EquipmentShowcase;
