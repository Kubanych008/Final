import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import InterF from "../interfeis/InterF";
import Contact from "../contact/Contact";
import "./Oplata.css";

const DeliveryPaymentPage = () => {
  const { t } = useTranslation();

  const [activeDeliverySection, setActiveDeliverySection] = useState("moscow");
  const [activePaymentSection, setActivePaymentSection] = useState("cash");

  const deliverySections = {
    moscow: t("delivery.moscow"),
    region: t("delivery.region"),
    russia: t("delivery.russia"),
    pickup: t("delivery.pickup"),
  };

  const paymentSections = {
    cash: t("payment.cash"),
    bank: t("payment.bank"),
    online: t("payment.online"),
    electronic: t("payment.electronic"),
    installment: t("payment.installment"),
    delivery: t("payment.delivery"),
    credit: t("payment.credit"),
  };

  return (
    <div className="delivery-payment-page">
      <InterF />

      {/* Hero Section */}
      <div
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27100%27 height=%27100%27 viewBox=%270 0 100 100%27%3E%3Cg fill=%27%23ffffff%27 fill-opacity=%270.1%27%3E%3Cpath d=%27M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3z%27/%3E%3C/g%3E%3C/svg%3E')",
          backgroundColor: "#1a1a1a",
          minHeight: "250px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          color: "white",
          padding: "40px 20px",
          position: "relative",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto", width: "100%" }}>
          <div style={{ fontSize: "14px", marginBottom: "15px", opacity: "0.8" }}>
            <Link to="/" style={{ color: "white", textDecoration: "none" }}>
              {t("navigation.home")}
            </Link>{" "}
            / <span style={{ color: "#ff6b35" }}>{t("delivery.title")}</span>
          </div>
          <h1
            style={{
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: "bold",
              margin: 0,
              letterSpacing: "1px",
            }}
          >
            {t("delivery.title")}
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 20px" }}>
        {/* Delivery Information Section */}
        <section style={{ marginBottom: "50px" }}>
          <h2
            style={{
              fontSize: "clamp(1.3rem, 2.5vw, 2rem)",
              fontWeight: "bold",
              marginBottom: "25px",
              color: "#2c2c2c",
              textAlign: "center",
            }}
          >
            {t("delivery.infoTitle")}
          </h2>

          <div
            style={{
              backgroundColor: "#f8f9fa",
              padding: "25px",
              borderRadius: "8px",
              marginBottom: "30px",
            }}
          >
            <p style={{ fontSize: "15px", lineHeight: "1.5", color: "#555", marginBottom: "15px" }}>
              {t("delivery.description1")}
            </p>
            <p style={{ fontSize: "15px", lineHeight: "1.5", color: "#555", marginBottom: "15px" }}>
              {t("delivery.description2")}
            </p>
            <p style={{ fontSize: "13px", color: "#888" }}>
              {t("delivery.contactInfo")} <strong>+7(985)055-78-88</strong>
            </p>
          </div>

          {/* Delivery Options */}
          <div style={{ display: "grid", gap: "15px" }}>
            {Object.entries(deliverySections).map(([key, title]) => (
              <div
                key={key}
                style={{
                  border: "1px solid #e0e0e0",
                  borderRadius: "6px",
                  overflow: "hidden",
                }}
              >
                <button
                  onClick={() =>
                    setActiveDeliverySection(activeDeliverySection === key ? "" : key)
                  }
                  style={{
                    width: "100%",
                    padding: "15px 18px",
                    background: activeDeliverySection === key ? "#ff6b35" : "#fff",
                    color: activeDeliverySection === key ? "white" : "#333",
                    border: "none",
                    textAlign: "left",
                    fontSize: "15px",
                    fontWeight: "500",
                    cursor: "pointer",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    transition: "all 0.3s ease",
                  }}
                >
                  {title}
                  <span
                    style={{
                      transform: activeDeliverySection === key ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.3s ease",
                      fontSize: "12px",
                    }}
                  >
                    ▼
                  </span>
                </button>
                {activeDeliverySection === key && (
                  <div
                    style={{
                      padding: "15px 18px",
                      backgroundColor: "#f8f9fa",
                      borderTop: "1px solid #e0e0e0",
                    }}
                  >
                    {/* Контент в зависимости от ключа */}
                    {key === "moscow" && (
                      <>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("delivery.moscowInfo1")}
                        </p>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("delivery.moscowInfo2")}
                        </p>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("delivery.moscowInfo3")}
                        </p>
                        <p style={{ fontSize: "14px" }}>{t("delivery.moscowInfo4")}</p>
                      </>
                    )}
                    {key === "region" && (
                      <>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("delivery.regionInfo1")}
                        </p>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("delivery.regionInfo2")}
                        </p>
                        <p style={{ fontSize: "14px" }}>{t("delivery.regionInfo3")}</p>
                      </>
                    )}
                    {key === "russia" && (
                      <>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("delivery.russiaInfo1")}
                        </p>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("delivery.russiaInfo2")}
                        </p>
                        <p style={{ fontSize: "14px" }}>{t("delivery.russiaInfo3")}</p>
                      </>
                    )}
                    {key === "pickup" && (
                      <>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("delivery.pickupInfo1")}
                        </p>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("delivery.pickupInfo2")}
                        </p>
                        <p style={{ fontSize: "14px" }}>{t("delivery.pickupInfo3")}</p>
                      </>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Payment Information Section */}
        <section>
          <h2
            style={{
              fontSize: "clamp(1.3rem, 2.5vw, 2rem)",
              fontWeight: "bold",
              marginBottom: "25px",
              color: "#2c2c2c",
              textAlign: "center",
            }}
          >
            {t("payment.infoTitle")}
          </h2>

          <div
            style={{
              backgroundColor: "#f8f9fa",
              padding: "25px",
              borderRadius: "8px",
              marginBottom: "30px",
            }}
          >
            <p style={{ fontSize: "15px", lineHeight: "1.5", color: "#555" }}>
              {t("payment.description")}
            </p>
          </div>

          {/* Payment Options */}
          <div style={{ display: "grid", gap: "15px" }}>
            {Object.entries(paymentSections).map(([key, title]) => (
              <div
                key={key}
                style={{
                  border: "1px solid #e0e0e0",
                  borderRadius: "6px",
                  overflow: "hidden",
                }}
              >
                <button
                  onClick={() =>
                    setActivePaymentSection(activePaymentSection === key ? "" : key)
                  }
                  style={{
                    width: "100%",
                    padding: "15px 18px",
                    background: activePaymentSection === key ? "#ff6b35" : "#fff",
                    color: activePaymentSection === key ? "white" : "#333",
                    border: "none",
                    textAlign: "left",
                    fontSize: "15px",
                    fontWeight: "500",
                    cursor: "pointer",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    transition: "all 0.3s ease",
                  }}
                >
                  {title}
                  <span
                    style={{
                      transform: activePaymentSection === key ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.3s ease",
                      fontSize: "12px",
                    }}
                  >
                    ▼
                  </span>
                </button>
                {activePaymentSection === key && (
                  <div
                    style={{
                      padding: "15px 18px",
                      backgroundColor: "#f8f9fa",
                      borderTop: "1px solid #e0e0e0",
                    }}
                  >
                    {/* Контент по платежу */}
                    {key === "cash" && (
                      <>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("payment.cashInfo1")}
                        </p>
                        <p style={{ fontSize: "14px" }}>{t("payment.cashInfo2")}</p>
                      </>
                    )}
                    {key === "bank" && (
                      <>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("payment.bankInfo1")}
                        </p>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("payment.bankInfo2")}
                        </p>
                        <p style={{ fontSize: "14px" }}>{t("payment.bankInfo3")}</p>
                      </>
                    )}
                    {key === "online" && (
                      <>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("payment.onlineInfo1")}
                        </p>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("payment.onlineInfo2")}
                        </p>
                        <p style={{ fontSize: "14px" }}>{t("payment.onlineInfo3")}</p>
                      </>
                    )}
                    {key === "electronic" && (
                      <>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("payment.electronicInfo1")}
                        </p>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("payment.electronicInfo2")}
                        </p>
                        <p style={{ fontSize: "14px" }}>{t("payment.electronicInfo3")}</p>
                      </>
                    )}
                    {key === "installment" && (
                      <>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("payment.installmentInfo1")}
                        </p>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("payment.installmentInfo2")}
                        </p>
                        <p style={{ fontSize: "14px" }}>{t("payment.installmentInfo3")}</p>
                      </>
                    )}
                    {key === "delivery" && (
                      <>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("payment.deliveryInfo1")}
                        </p>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("payment.deliveryInfo2")}
                        </p>
                        <p style={{ fontSize: "14px" }}>{t("payment.deliveryInfo3")}</p>
                      </>
                    )}
                    {key === "credit" && (
                      <>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("payment.creditInfo1")}
                        </p>
                        <p style={{ marginBottom: "10px", fontSize: "14px" }}>
                          {t("payment.creditInfo2")}
                        </p>
                        <p style={{ fontSize: "14px" }}>{t("payment.creditInfo3")}</p>
                      </>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      <Contact />
    </div>
  );
};

export default DeliveryPaymentPage;
