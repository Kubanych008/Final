import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import workshopIMG from '../../assets/workShopIMG.png'
import "./workshop.scss"
import FaqList from '../FaqList/FaqList';
import InterF from '../interfeis/InterF';
import Contact from '../contact/Contact'

function Workshop() {
  const { t } = useTranslation();

  // Берём массивы из переводов
  const worksShop = t('worksShop', { returnObjects: true });
  const serviceData = t('serviceData', { returnObjects: true });

  return (
    <div className='workshop'>
      <InterF />
      <div className="workshop-head">
        <img src={workshopIMG} alt="" />
        <div className='workshop-head-text container'>
          <div className="head-text">
            <Link to='/' className='home-link'>{t('workshop.homeLink')}</Link>
            <p>{t('workshop.title')}</p>
          </div>
          <h1>{t('workshop.title')}</h1>
        </div>
      </div>
      <div className="workshop-1">
        <div className="workshop-content">
          <div className="workshop-text">
            <p>{t('workshop.description1')}</p>
          </div>
          <div className="workshop-text">
            <p>{t('workshop.description2')}</p>
            <p>{t('workshop.description3')}</p>
          </div>
        </div>
      </div>
      <div className="workshop-prices container">
        <h1>{t('workshop.mainServicesTitle')}</h1>
        <div className="workshop-cards">
          {worksShop.map((item, index) => (
            <div key={index} className="workshop-card">
              <h4>{item.work}</h4>
              <h3>{item.priceWork}</h3>
            </div>
          ))}
        </div>
      </div>
      <div className="dop-uslugi">
        <h1 className='container'>{t('workshop.additionalServicesTitle')}</h1>
        <FaqList data={serviceData} />
      </div>
      <Contact />
    </div>
  )
}

export default Workshop
