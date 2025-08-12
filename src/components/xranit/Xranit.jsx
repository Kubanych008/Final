import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import img from '../../assets/велик.jpg';
import Logo from '../Logo/Logo';
import InterF from "../interfeis/InterF";
import Contact from '../contact/Contact';
import './Xranit.css';

const StorageSection = () => {
  const { t } = useTranslation();

  return (
    <section>
      <InterF />

      {/* === HERO === */}
      <div
        className="storage-hero"
        style={{
          backgroundImage: `url(${img})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          height: "400px",
          color: "#fff",
        }}
      >
        <div className="breadcrumb">
          <span>{t("storage.breadcrumb.home")}</span> / <span className="active">{t("storage.breadcrumb.active")}</span>
        </div>
        <h1>{t("storage.title")}</h1>
      </div>

      {/* === CONTENT === */}
      <div className="container storage-content">
        <div className="storage-description">
          <p>{t("storage.description")}</p>
        </div>

        <div className="storage-options">
          <div className="storage-card orange-card">
            <div className="storage-card-content">
              <h3>{t("storage.cards.card1.title")}</h3>
              <p>{t("storage.cards.card1.desc")}</p>
            </div>
          </div>

          <div className="storage-card dark-card">
            <div className="storage-card-content">
              <p>{t("storage.cards.card2.desc")}</p>
            </div>
          </div>
        </div>
      </div>

      <Logo />
      <Contact />
    </section>
  );
};

export default StorageSection;
