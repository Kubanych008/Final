import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import InterF from './Interfeis/InterF';
import Logo from './Logo/Logo';
import Contact from './contact/Contact';

export default function BikeAccessories() {
  const { t } = useTranslation();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [modalImage, setModalImage] = useState(null);

  const bikeAccessories = [
    {
      id: 1,
      name: t('products.helmet.name'),
      price: t('products.helmet.price'),
      image: 'https://velo.kg/wp-content/uploads/2025/01/9helmet-bike-west-biking.png',
      description: t('products.helmet.description')
    },
    {
      id: 2,
      name: t('products.lock.name'),
      price: t('products.lock.price'),
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1Mfkz6DP1hW1uRULxoQsen1MBM2Uzu9ZQ7w&s',
      description: t('products.lock.description')
    },
    {
      id: 3,
      name: t('products.lights.name'),
      price: t('products.lights.price'),
      image: 'https://img5.lalafo.com/i/posters/api/67/53/94/velosipednyj-fonar-s-signalom-id-37653304-846841513.jpeg',
      description: t('products.lights.description')
    },
    {
      id: 4,
      name: t('products.bag.name'),
      price: t('products.bag.price'),
      image: 'https://img5.lalafo.com/i/posters/api/7b/bc/2e/90c6a22d09d9830e63c7bb14f4.jpeg',
      description: t('products.bag.description')
    },
    {
      id: 5,
      name: t('products.gloves.name'),
      price: t('products.gloves.price'),
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz-H8_rGQIL3F1g6Ggqt65HGEbKAaM1rTW2w&s',
      description: t('products.gloves.description')
    },
    {
      id: 6,
      name: t('products.bell.name'),
      price: t('products.bell.price'),
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFOX7Fj8u6XOIG0TPJA4EIu6HTHurrLERAPA&s',
      description: t('products.bell.description')
    },
    {
      id: 7,
      name: t('products.pump.name'),
      price: t('products.pump.price'),
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEZ7AeApioVH1F5Fnp77LXzYKsn7BZ7RYVzA&s',
      description: t('products.pump.description')
    },
    {
      id: 8,
      name: t('products.bottle.name'),
      price: t('products.bottle.price'),
      image: 'https://velo.kg/wp-content/uploads/2024/03/butylka-dlya-vody1.png',
      description: t('products.bottle.description')
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bikeAccessories.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [bikeAccessories.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % bikeAccessories.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + bikeAccessories.length) % bikeAccessories.length);
  };

  const getVisibleSlides = () => {
    const slides = [];
    for (let i = 0; i < 4; i++) {
      const index = (currentSlide + i) % bikeAccessories.length;
      slides.push(bikeAccessories[index]);
    }
    return slides;
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <InterF />

      {/* Заголовок */}
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
            {t('bikeAccessories.title')}
          </h1>
          <p className="text-lg text-gray-600 text-center mt-2">
            {t('bikeAccessories.subtitle')}
          </p>
        </div>
      </header>

      {/* Слайдер */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
          {t('bikeAccessories.sectionAccessories')}
        </h2>

        <div className="relative mb-12">
          <div className="overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {getVisibleSlides().map((accessory, index) => (
                <div
                  key={`${accessory.id}-${currentSlide}-${index}`}
                  className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
                >
                  <img
                    src={accessory.image}
                    alt={accessory.name}
                    className="w-full h-64 object-cover cursor-pointer"
                    onClick={() => setModalImage(accessory.image)}
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{accessory.name}</h3>
                    <p className="text-gray-600 mb-4">{accessory.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-green-600">{accessory.price}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Навигация */}
          <button onClick={prevSlide} className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg">
            ◀
          </button>
          <button onClick={nextSlide} className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg">
            ▶
          </button>
        </div>
      </div>

      {/* Модальное окно */}
      {modalImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
          onClick={() => setModalImage(null)}
        >
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setModalImage(null)}
              className="absolute top-4 right-4 text-white text-3xl"
            >
              ×
            </button>
            <img
              src={modalImage}
              alt="Изображение аксессуара"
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
