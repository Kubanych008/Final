import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronDown, ChevronUp, MapPin, Clock, Phone, Mail } from 'lucide-react';
import map from '../../assets/map.png';
import img1 from '../../assets/reactengle1.png';
import img2 from '../../assets/image 86.png';
import Logo from '../Logo/Logo';
import InterF from '../interfeis/InterF';
import Contact from '../contact/Contact';

const ContactFaqSection = () => {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState(0);
  const [formData, setFormData] = useState({
    phone: '',
    name: '',
    email: '',
    message: ''
  });

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? -1 : index);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      alert(t('contactForm.successMessage'));
      setFormData({ phone: '', name: '', email: '', message: '' });
    } else {
      alert(t('contactForm.errorMessage'));
    }
  };

  const faqData = t('faq.questions', { returnObjects: true });

  return (
    <div className="min-h-screen bg-gray-50">
      <InterF />
      <section className="max-w-[1920px] h-[300px] bg-aqua ">
        <div className="absolute inset-0 opacity-25">
          <div className="w-full h-[300px]" style={{ backgroundImage: `url(${img1})` }}></div>
        </div>

        <div className="w-full relative z-10">
           <div className="text-center mb-12">
           <div className="blog-hero" style={{ backgroundImage: `url(${img1})` , height:250}}>
        <div className="breadcrumb">
          <Link to="/">{t('navigation.home')}  </Link> / <span className="contacts" style={{color: 'orange'}}> {t('navigation.contacts')}</span>
        </div>
      </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4" style={{ marginRight: 800, marginTop:100 }}>{t('contacts.title')}</h1>
          </div>

          <div className="mb-12">
            <div className="relative w-[1920px] h-[500px] h-64 md:h-80 lg:h-96 rounded-lg overflow-hidden shadow-2xl">
              <img src={map} alt="Map" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto relative z-10">
            <div>
              <div className="mb-8">
                <h3 className="text-xl md:text-2xl font-bold mb-4 flex items-center">
                  <MapPin className="w-6 h-6 mr-2 text-orange-400" />
                  {t('contacts.storeAddress')}:
                </h3>
                <p className="text-black text-lg">{t('contacts.address')}</p>
              </div>

              <div className="mb-8">
                <h3 className="text-xl md:text-2xl font-bold mb-4 flex items-center">
                  <Clock className="w-6 h-6 mr-2 text-orange-400" />
                  {t('contacts.workingHours')}:
                </h3>
                <div className="text-black space-y-1">
                  <p>{t('contacts.schedule')}</p>
                  <p>{t('contacts.noDaysOff')}</p>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-xl md:text-2xl font-bold mb-4 flex items-center">
                  <Phone className="w-6 h-6 mr-2 text-orange-400" />
                  {t('contacts.phone')}:
                </h3>
                <div className="text-black space-y-2">
                  <p className="text-lg hover:text-orange-400 transition-colors cursor-pointer">+7 (495) 055-75-86</p>
                  <p className="text-lg hover:text-orange-400 transition-colors cursor-pointer">+7 (865) 142-22-99</p>
                </div>
              </div>

              <div>
                <h3 className="text-xl md:text-2xl font-bold mb-4 flex items-center">
                  <Mail className="w-6 h-6 mr-2 text-orange-400" />
                  Email:
                </h3>
                <div className="text-black space-y-2">
                  <p><span className="hover:text-orange-400 transition-colors cursor-pointer">order@world-bike.ru</span> <span className="text-black ml-2">— {t('contacts.orders')}</span></p>
                  <p><span className="hover:text-orange-400 transition-colors cursor-pointer">info@world-bike.ru</span> <span className="text-black ml-2">— {t('contacts.info')}</span></p>
                  <p><span className="hover:text-orange-400 transition-colors cursor-pointer">opt@world-bike.ru</span> <span className="text-black ml-2">— {t('contacts.wholesale')}</span></p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl md:text-2xl font-bold mb-6 text-orange-400">{t('contacts.legalInfo')}</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-black text-sm mb-1">{t('contacts.name')}:</p>
                    <p className="text-white font-medium">ИП НЕГРЕБИН ВЛАДИСЛАВ ВЯЧЕСЛАВОВИЧ</p>
                  </div>
                  <div>
                    <p className="text-black text-sm mb-1">ИНН:</p>
                    <p className="text-white font-mono">402579939444</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-black text-sm mb-1">ОГРН:</p>
                    <p className="text-black font-mono">317402700004683</p>
                  </div>
                  <div>
                    <p className="text-black text-sm mb-1">БИК:</p>
                    <p className="text-black font-mono">044525974</p>
                  </div>
                </div>

                <div>
                  <p className="text-black text-sm mb-1">{t('contacts.actualAddress')}:</p>
                  <p className="text-black">Москва, ул. Доватора, дом 7/8 с1</p>
                </div>

                <div>
                  <p className="text-black text-sm mb-1">{t('contacts.legalAddress')}:</p>
                  <p className="text-black">Москва, ул. Доватора, дом 7/8 с1</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-black text-sm mb-1">{t('contacts.account')}:</p>
                    <p className="text-black font-mono text-sm">40802810800000085888</p>
                  </div>
                  <div>
                    <p className="text-black text-sm mb-1">{t('contacts.bank')}:</p>
                    <p className="text-black text-sm">АО «ТИНЬКОФФ БАНК»</p>
                  </div>
                </div>

                <div>
                  <p className="text-black text-sm mb-1">{t('contacts.correspondentAccount')}:</p>
                  <p className="text-black font-mono text-sm">30101810145250000974</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-16 px-4" style={{ background: 'linear-gradient(135deg, #FF6B35 0%, #F7931E 50%, #FFD700 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="order-1 lg:order-1">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">{t('contactForm.title')}</h2>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <input type="tel" name="phone" placeholder={t('contactForm.phonePlaceholder')} value={formData.phone} onChange={handleInputChange} className="w-full p-3 md:p-4 rounded-lg border-none outline-none text-gray-800 placeholder-gray-500" />
                  <input type="text" name="name" placeholder={t('contactForm.namePlaceholder')} value={formData.name} onChange={handleInputChange} className="w-full p-3 md:p-4 rounded-lg border-none outline-none text-gray-800 placeholder-gray-500" />
                </div>
                <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleInputChange} className="w-full p-3 md:p-4 rounded-lg border-none outline-none text-gray-800 placeholder-gray-500" />
                <textarea name="message" placeholder={t('contactForm.messagePlaceholder')} rows="4" value={formData.message} onChange={handleInputChange} className="w-full p-3 md:p-4 rounded-lg border-none outline-none resize-none text-gray-800 placeholder-gray-500"></textarea>
                <button onClick={handleSubmit} className="w-full bg-white text-orange-500 font-bold py-3 md:py-4 px-6 rounded-lg hover:bg-gray-100 transition duration-300 text-lg">{t('contactForm.submitButton')}</button>
              </div>
            </div>

            <div className="order-2 lg:order-2">
              <div className="relative h-64 md:h-80 lg:h-96 rounded-lg overflow-hidden shadow-2xl">
                <img src={img2} alt="Cyclist" className="w-full h-full object-cover" />
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-8 md:py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-8 md:mb-12 text-gray-800">{t('faq.title')}</h2>

          <div className="space-y-3 md:space-y-4">
            {faqData.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                <button onClick={() => toggleFaq(index)} className={`w-full p-4 md:p-6 text-left font-semibold flex items-center justify-between transition-all duration-300 ${openFaq === index ? 'text-white' : 'text-gray-800 hover:bg-gray-50'}`} style={{ background: openFaq === index ? 'linear-gradient(135deg, #FF6B35 0%, #F7931E 100%)' : 'transparent' }}>
                  <span className="text-sm md:text-base lg:text-lg pr-4">{faq.question}</span>
                  <div className="flex-shrink-0">
                    {openFaq === index ? (<ChevronUp className="w-5 h-5 md:w-6 md:h-6" />) : (<ChevronDown className="w-5 h-5 md:w-6 md:h-6" />)}
                  </div>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openFaq === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="p-4 md:p-6 bg-gray-50 border-t border-gray-200">
                    <p className="text-gray-700 leading-relaxed text-sm md:text-base">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Logo />
      <Contact />
    </div>
  );
};

export default ContactFaqSection;
