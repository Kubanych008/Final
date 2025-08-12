import React from 'react';
import { useTranslation } from 'react-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import { Link } from 'react-router-dom';
import about from "../../assets/about.png";
import { FaOdnoklassniki, FaVk, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";
import { FaSquarePhone } from "react-icons/fa6";
import cycle from "../../assets/cycle.png"
import cycle2 from "../../assets/cycle2.png"
import cycle3 from "../../assets/cycle3.png"
import bike from "../../assets/bike.png"
import InterF from '../interfeis/InterF';
import BikeBrands from '../Logo/Logo';
import Contact from '../contact/Contact'
import "./About.scss";

function About() {
  const { t } = useTranslation();

  const bikeBrands = t('about.brands.bikes', { returnObjects: true });
  const accessoriesBrands = t('about.brands.accessories', { returnObjects: true });
  const partsBrands = t('about.brands.parts', { returnObjects: true });
  const teamHelpPoints = t('about.team.helpPoints', { returnObjects: true });

  return (
    <div className='about'>
      <InterF />
      <div className='about-head'>
        <img src={about} alt="banner" />
        <div className='about-head-text container'>
          <div className="head-text">
            <Link to='/' className='home-link'>{t('about.breadcrumb.home')} /</Link>
            <p>{t('about.breadcrumb.about')}</p>
          </div>
          <h1>{t('about.title')}</h1>
        </div>
      </div>

      <div className='content'>
        <div className='content-text container'>
          <h1>
            <span>{t('about.headerSpan')}</span> {t('about.headerRest')}
          </h1>
        </div>

        <div className='content-section container'>
          <div className='content-box'>
            <h5>{t('about.sections.storage.title')}</h5>
            <p>{t('about.sections.storage.text')}</p>
            <Link to="/storage">{t('about.sections.storage.link')}</Link>
          </div>

          <div className='content-box1'>
            <h5>{t('about.sections.workshop.title')}</h5>
            <p>{t('about.sections.workshop.text')}</p>
            <Link to="/workshop">{t('about.sections.workshop.link')}</Link>
          </div>

          <div className='content-box2'>
            <h5>{t('about.sections.warranty.title')}</h5>
            <p>{t('about.sections.warranty.text')}</p>
            <Link to="/warranty">{t('about.sections.warranty.link')}</Link>
          </div>
        </div>
      </div>

      <div className='frame'>
        <div className='des-frame container'>
          <h1>{t('about.aboutWords.title')}</h1>
          <p>{t('about.aboutWords.text1')}</p>
          <p>{t('about.aboutWords.text2')}</p>
          <div className='icons'>
            <div className='icon'><h6><FaOdnoklassniki /></h6></div>
            <div className='icon'><h6><FaVk /></h6></div>
            <div className='icon'><h6><FaTelegramPlane /></h6></div>
            <div className='icon'><h6><FaWhatsapp /></h6></div>
            <div className='icon'><h6><FaSquarePhone /></h6></div>
          </div>
        </div>
        <div className='frame-image'>
          <img src={cycle} alt="bike" />
        </div>
      </div>

      <div className='ad'>
        <h1 className='container'>{t('about.ad.title')}</h1>
        <div className='thum container'>
          <h6>{t('about.ad.text1')}</h6>
          <p>{t('about.ad.text2')}</p>
        </div>
        <img src={cycle2} alt="cycle-promo" />
      </div>

      <div className='slice'>
        <h1 className='container'>{t('about.brands.title')}</h1>
        <div className='slicer-content'>

          <div className='brands-card'>
            <h5>{t('about.brands.bikesTitle')}</h5>
            <ul>
              {bikeBrands.map((brand) => (
                <li key={brand}>{brand}</li>
              ))}
            </ul>
          </div>

          <div className='brands-card2'>
            <h5>{t('about.brands.accessoriesTitle')}</h5>
            <ul>
              {accessoriesBrands.map((brand) => (
                <li key={brand}>{brand}</li>
              ))}
            </ul>
          </div>

          <div className='brands-card3'>
            <h5>{t('about.brands.partsTitle')}</h5>
            <ul>
              {partsBrands.map((brand) => (
                <li key={brand}>{brand}</li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      <div className='contact'>
        <div className='des-contact container'>
          <h1>{t('about.contact.questions')}</h1>
          <p>{t('about.contact.call')}</p>
          <h1>{t('about.contact.phone')}</h1>
          <p>{t('about.contact.invite')}</p>
        </div>
        <img src={cycle3} alt="contact" />
      </div>

      <div className='bike-section container'>
        <h1>{t('about.team.title')}</h1>
        <div className='part-section'>
          <div className='bike-left'>
            <p>{t('about.team.text')}</p>
            <ul>
              <h5>{t('about.team.helpTitle')}</h5>
              {teamHelpPoints.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>
          <div className='bike-right'>
            <img src={bike} alt="team" />
          </div>
        </div>
      </div>

      <div className='gallery'>
        <h1>{t('about.gallery.title')}</h1>
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={3}
          navigation
          loop={true}
          grabCursor={true}
        >
          <SwiperSlide><img src="https://i.pinimg.com/736x/bd/9d/ab/bd9dab479e46612597e79ab5c965325e.jpg" alt="gallery1" /></SwiperSlide>
          <SwiperSlide><img src="https://i.pinimg.com/736x/33/dd/14/33dd1428994edb0e246245bd11520702.jpg" alt="gallery2" /></SwiperSlide>
          <SwiperSlide><img src="https://i.pinimg.com/736x/0d/2f/08/0d2f08700738a919438152e7011aca64.jpg" alt="gallery3" /></SwiperSlide>
          <SwiperSlide><img src="https://i.pinimg.com/736x/2b/ec/8c/2bec8ce5f0d31d5fb19e389a6ac50447.jpg" alt="gallery4" /></SwiperSlide>
          <SwiperSlide><img src="https://i.pinimg.com/736x/85/25/13/8525139dbb4bf89a2ca46dbd676e8fd6.jpg" alt="gallery5" /></SwiperSlide>
          <SwiperSlide><img src="https://i.pinimg.com/736x/92/c6/35/92c6350c748f21013c1e828cb94cc74a.jpg" alt="gallery6" /></SwiperSlide>
          <SwiperSlide><img src="https://i.pinimg.com/736x/21/38/4c/21384c8a87b004d366ff7173445c8e87.jpg" alt="gallery7" /></SwiperSlide>
          <SwiperSlide><img src="https://i.pinimg.com/736x/fb/64/39/fb6439c1327813670312e1a34265f71a.jpg" alt="gallery8" /></SwiperSlide>
          <SwiperSlide><img src="https://i.pinimg.com/736x/2e/14/8f/2e148ff4b34ca0360bcb5905eb775625.jpg" alt="gallery9" /></SwiperSlide>
          <SwiperSlide><img src="https://i.pinimg.com/736x/dc/fc/e0/dcfce0c2755b7afe7ad4db4de748a086.jpg" alt="gallery10" /></SwiperSlide>
          <SwiperSlide><img src="https://i.pinimg.com/736x/38/e1/2a/38e12a06c781f04ba9df5ef063737ab6.jpg" alt="gallery11" /></SwiperSlide>
          <SwiperSlide><img src="https://i.pinimg.com/736x/92/7c/41/927c41a74f6bbdb05cc3f293e65d7768.jpg" alt="gallery12" /></SwiperSlide>
          <SwiperSlide><img src="https://i.pinimg.com/736x/a8/be/b2/a8beb26b6d8ef6ca55e5751b730f8872.jpg" alt="gallery13" /></SwiperSlide>
          <SwiperSlide><img src="https://i.pinimg.com/736x/43/45/d8/4345d8c8d4ebe6376d1ced3c219b7ed8.jpg" alt="gallery14" /></SwiperSlide>
          <SwiperSlide><img src="https://i.pinimg.com/736x/1a/f5/56/1af556f75e80f1bce1119844ca94df59.jpg" alt="gallery15" /></SwiperSlide>
          <SwiperSlide><img src="https://i.pinimg.com/736x/21/f0/21/21f021ce597f40feac81561613e28ce1.jpg" alt="gallery16" /></SwiperSlide>
          <SwiperSlide><img src="https://i.pinimg.com/736x/1b/51/a9/1b51a9bc23a739495bc11efc5cd0af9c.jpg" alt="gallery17" /></SwiperSlide>
        </Swiper>
      </div>

      <div className='gallery'>
        <h1>{t('about.contact.title')}</h1>
        <div className="map-content">
          <iframe
            className="map"
            title="Bishkek Map"
            src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d7120.221850199678!2d74.58019671435099!3d42.88388528486551!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sru!2sus!4v1743502545480!5m2!1sru!2sus"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      <div className='information'>
        <div className='collab'>
          <div className='address'>
            <div className='inf-box'>
              <h6>{t('about.legal.nameTitle')}</h6>
              <p>{t('about.legal.name')}</p>
              <p><strong>ИНН:</strong> {t('about.legal.inn')}</p>
              <p><strong>ОГРН:</strong> {t('about.legal.ogrn')}</p>
            </div>
            <div className='inf-box'>
              <h6>{t('about.legal.addressesTitle')}</h6>
              <p><strong>{t('about.legal.addressActualTitle')}</strong> {t('about.legal.addressActual')}</p>
              <p><strong>{t('about.legal.addressLegalTitle')}</strong> {t('about.legal.addressLegal')}</p>
            </div>
            <div className='inf-box'>
              <h6>{t('about.legal.bankTitle')}</h6>
              <p><strong>{t('about.legal.accountTitle')}</strong> {t('about.legal.account')}</p>
              <p><strong>{t('about.legal.bankName')}</strong> {t('about.legal.bank')}</p>
              <p><strong>{t('about.legal.correspondentTitle')}</strong> {t('about.legal.correspondent')}</p>
              <p><strong>{t('about.legal.bikTitle')}</strong> {t('about.legal.bik')}</p>
            </div>
          </div>
        </div>
      </div>

      <BikeBrands />
      <Contact />
    </div>
  );
}

export default About;
