import React from "react";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "./upHeader.css";

import { Pagination } from "swiper/modules";

const BikesSection = () => {
  const { t } = useTranslation();

  return (
    <div className="bikes-section-wrapper">
      <Swiper
        slidesPerView={1.2}
        spaceBetween={20}
        pagination={{ clickable: true }}
        breakpoints={{
          768: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
        }}
        modules={[Pagination]}
      >
        <SwiperSlide>
          <div className="bike-card">
            <h3>
              {t("bikes.extremeRidingLine1")}
              <br />
              {t("bikes.extremeRidingLine2")}
              <br />
              {t("bikes.extremeRidingLine3")}
            </h3>
            <a href="https://www.velosklad.ru/velo-obzor/info/91-strit-ekstremalnyy-sport-dlya-zhiteley-goroda">{t("bikes.moreDetails")}</a>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="bike-card">
            <h3>
              {t("bikes.professionalBikesLine1")}
              <br />
              {t("bikes.professionalBikesLine2")}
            </h3>
            <a href="https://lalafo.kg/bishkek/velosipedy/q-%D0%BF%D1%80%D0%BE%D1%84%D0%B5%D1%81%D1%81%D0%B8%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B2%D0%B5%D0%BB%D0%BE%D1%81%D0%B8%D0%BF%D0%B5%D0%B4%D1%8B">{t("bikes.moreDetails")}</a>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="bike-card">
            <h3>
              {t("bikes.longRideLine1")}
              <br />
              {t("bikes.longRideLine2")}
            </h3>
            <a href="https://antijeans.com/bike-travel/puteshestvovat-na-shosseinike/">{t("bikes.moreDetails")}</a>
          </div>
        </SwiperSlide>
        {/* Добавь ещё слайды если надо */}
      </Swiper>
    </div>
  );
};

export default BikesSection;
