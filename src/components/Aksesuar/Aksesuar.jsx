import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import InterF from '../Interfeis/InterF';
import Logo from '../Logo/Logo';
import Contact from '../contact/Contact';

export default function PartsSection() {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [modalImage, setModalImage] = useState(null);

  const featuredProducts = t('partsSection.featured', { returnObjects: true });
  const categories = t('partsSection.categories', { returnObjects: true });

  // Автопереключение слайдов
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredProducts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [featuredProducts.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredProducts.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length);
  };

  const getVisibleSlides = () => {
    const slides = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentSlide + i) % featuredProducts.length;
      slides.push(featuredProducts[index]);
    }
    return slides;
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <InterF />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!selectedCategory ? (
          <>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              {t('partsSection.title')}
            </h2>

            <div className="relative mb-12">
              <div className="overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {getVisibleSlides().map((product, index) => (
                    <div
                      key={`${index}-${currentSlide}`}
                      className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-500"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-64 object-cover cursor-pointer"
                        onClick={() => setModalImage(product.image)}
                        onError={(e) => {
                          e.target.src =
                            'https://via.placeholder.com/400x300/3b82f6/white?text=' +
                            encodeURIComponent(product.name);
                        }}
                      />
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                        <p className="text-gray-600 mb-4">{product.description}</p>
                        <div className="flex justify-between items-center">
                          <span className="text-2xl font-bold text-blue-600">{product.price}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Кнопки навигации */}
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow"
              >
                ◀
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow"
              >
                ▶
              </button>
            </div>
          </>
        ) : (
          <div>
            <div className="text-center mb-8">
              <button
                onClick={() => setSelectedCategory(null)}
                className="mb-4 text-blue-600 hover:text-blue-800 font-medium"
              >
                {t('partsSection.back')}
              </button>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {categories[selectedCategory].title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {categories[selectedCategory].items.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                >
                  <div
                    className="relative h-64 overflow-hidden cursor-pointer"
                    onClick={() => setModalImage(item.image)}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h3>
                    <p className="text-gray-600 mb-4">{item.description}</p>
                    <span className="text-2xl font-bold text-blue-600">{item.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {modalImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
          style={{ backdropFilter: 'blur(10px)' }}
          onClick={() => setModalImage(null)}
        >
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setModalImage(null)}
              className="absolute top-4 right-4 text-white text-3xl hover:text-gray-300 z-10"
            >
              ×
            </button>
            <img
              src={modalImage}
              alt="part"
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
      <Logo />
      <Contact />
    </div>
  );
}
