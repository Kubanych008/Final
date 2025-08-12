import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Menu.module.scss';

import img1 from '../../assets/menu1img.png';
import img2 from '../../assets/menu2img.png';
import img3 from '../../assets/menu3img.png';
import img4 from '../../assets/menu4img.png';
import img5 from '../../assets/menu5img.png';
import img6 from '../../assets/menu6img.png';

const Menu = () => {
  const nav = useNavigate()

  const goToCatalog = ()=>{
    nav('/velosipedy')
  }

  const goToCatalogOne = ()=>{
    nav('/ekipirovka')
  }
  const goToCatalogTwo = ()=>{
    nav('/velostanki')
  }
  const goToCatalogThree = ()=>{
    nav('/aksessuary')
  }
  const goToCatalogFour = ()=>{
    nav('/zapchasti')
  }
  return (
    <div className={styles.menu}>
      <h1 className='catalog'>КАТАЛОГ</h1>
      <ul>
        {/* Велосипеды */}
          <div className={`${styles.bike} ${styles.black}`}
          onClick={goToCatalog}
          >
            <li>Велосипеды</li>
            <img src={img1} alt="Велосипеды" />
          </div>
        

        <div className={styles.downblock}>
          {/* Trade-in */}
            <div className={`${styles.tradein} ${styles.black}`}
            onClick={goToCatalog}
            >
              <li>Trade-in</li>
              <img src={img2} alt="Trade-in" />
            </div>
          

          <div className={styles.downleftblock}>
            <div className={styles.miniblock1}>
              {/* Запчасти */}
                <div className={`${styles.hellper} ${styles.black}`}
                onClick={goToCatalogFour}
                >
                  <li>Запчасти</li>
                  <img src={img3} alt="Запчасти" />
                </div>
              

              {/* Аксессуары */}
                <div className={`${styles.аксесуар} ${styles.black}`}
                onClick={goToCatalogThree}
                >
                  <img src={img4} alt="Аксессуары" />
                  <li>Аксессуары</li>
                </div>
              
            </div>

            <div className={styles.miniblock2}>
              {/* Экипировка */}
                <div className={`${styles.экипировка} ${styles.black}`}
                onClick={goToCatalogOne}
                >
                  <li>Экипировка</li>
                  <img src={img5} alt="Экипировка" />
                </div>
              

              {/* Велостанки */}
                <div className={`${styles.велостанки} ${styles.black}`}
                onClick={goToCatalogTwo}
                >
                  <li>Велостанки</li>
                  <img src={img6} alt="Велостанки" />
                </div>
              
            </div>
          </div>
        </div>
      </ul>
    </div>
  );
};

export default Menu;
