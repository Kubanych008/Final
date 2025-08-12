import React from "react";
import map from "../../assets/map.png";
import { useTranslation } from "react-i18next"; 
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./ContactOne.css";

const ContactOne = () => {
  const { t } = useTranslation();

  return (
    <section className="contact-one py-5">
      <h1 className="contact-title mb-4 text-start">{t("contact.title")}</h1>
      
      <div className="contact-map-full">
        <img src={map} alt={t("contact.mapAlt")} className="img-fluid w-100" />
      </div>
      
      <div className="container px-5 mt-4">
        <div className="contact-details d-flex flex-wrap" style={{ gap: "40px" }}>
          <div className="detail-item d-flex align-items-start" style={{ minWidth: "150px" }}>
            <i className="bi bi-telephone-fill me-2"></i>
            <div className="detail-text">
              <p className="mb-1">{t("contact.phone1")}</p>
              <p className="mb-0">{t("contact.phone2")}</p>
            </div>
          </div>

          <div className="detail-item d-flex align-items-start" style={{ minWidth: "150px" }}>
            <i className="bi bi-geo-alt-fill me-2"></i>
            <p className="mb-0">{t("contact.address")}</p>
          </div>

          <div className="detail-item d-flex align-items-start" style={{ minWidth: "150px" }}>
            <i className="bi bi-envelope-fill me-2"></i>
            <p className="mb-0">{t("contact.email")}</p>
          </div>

          <div className="detail-item d-flex align-items-start" style={{ minWidth: "150px" }}>
            <i className="bi bi-calendar-event-fill me-2"></i>
            <p className="mb-0">
              {t("contact.workdays")}<br />
              {t("contact.hours")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactOne;
