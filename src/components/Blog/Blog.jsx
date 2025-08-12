import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import fonImg from '../../assets/контракт.png';
import img1 from '../../assets/Frame 87.png';
import img2 from '../../assets/Frame 87 (1).png';
import img3 from '../../assets/Frame 87 (2).png';
import img4 from '../../assets/Frame 87 (3).png';
import img5 from '../../assets/Frame 87 (4).png';
import img6 from '../../assets/Frame 87 (5).png';
import Logo from "../Logo/Logo";
import InterF from "../interfeis/InterF";
import Contact from '../contact/Contact';
import "./Blog.css";

const BlogSection = () => {
  const { t } = useTranslation();
  const [showOffcanvas, setShowOffcanvas] = useState(false);
  const [selectedBike, setSelectedBike] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [visibleCount, setVisibleCount] = useState(6);

  const blogPosts = [
    { id: 1, date: "14.02.2023", category: "#обзор", titleKey: "blog.posts.1.title", image: img1, fullDescriptionKey: "blog.posts.1.fullDescription" },
    { id: 2, date: "28.02.2023", category: "#обзор", titleKey: "blog.posts.2.title", image: img2, fullDescriptionKey: "blog.posts.2.fullDescription" },
    { id: 3, date: "24.02.2023", category: "#обзор", titleKey: "blog.posts.3.title", image: img3, fullDescriptionKey: "blog.posts.3.fullDescription" },
    { id: 4, date: "24.02.2023", category: "#обзор", titleKey: "blog.posts.4.title", image: img4, fullDescriptionKey: "blog.posts.4.fullDescription" },
    { id: 5, date: "24.02.2023", category: "#обзор", titleKey: "blog.posts.5.title", image: img5, fullDescriptionKey: "blog.posts.5.fullDescription" },
    { id: 6, date: "24.02.2023", category: "#обзор", titleKey: "blog.posts.6.title", image: img6, fullDescriptionKey: "blog.posts.6.fullDescription" },
    { id: 7, date: "14.02.2023", category: "#обзор", titleKey: "blog.posts.1.title", image: img1, fullDescriptionKey: "blog.posts.1.fullDescription" },
    { id: 8, date: "28.02.2023", category: "#обзор", titleKey: "blog.posts.2.title", image: img2, fullDescriptionKey: "blog.posts.2.fullDescription" },
    { id: 9, date: "24.02.2023", category: "#обзор", titleKey: "blog.posts.3.title", image: img3, fullDescriptionKey: "blog.posts.3.fullDescription" },
    { id: 10, date: "24.02.2023", category: "#обзор", titleKey: "blog.posts.4.title", image: img4, fullDescriptionKey: "blog.posts.4.fullDescription" },
    { id: 11, date: "24.02.2023", category: "#обзор", titleKey: "blog.posts.5.title", image: img5, fullDescriptionKey: "blog.posts.5.fullDescription" },
    { id: 12, date: "24.02.2023", category: "#обзор", titleKey: "blog.posts.6.title", image: img6, fullDescriptionKey: "blog.posts.6.fullDescription" }
  ];

  const handleCardClick = (bike) => {
    setSelectedBike(bike);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedBike(null);
  };

  const handleLoadMore = () => {
    if (visibleCount === blogPosts.length) {
      setVisibleCount(6);
    } else {
      setVisibleCount(blogPosts.length);
    }
  };

  return (
    <section>
      <InterF />
      {/* HERO */}
      <div className="blog-hero" style={{ backgroundImage: `url(${fonImg})` }}>
        <div className="breadcrumb">
          <Link to="/">{t("navigation.home")}</Link> / <span className="active">{t("blog.title")}</span>
        </div>
        <h1>{t("blog.title")}</h1>
      </div>

      {/* BLOG GRID */}
      <div className="container blog-content">
        <div className="blog-grid">
          {blogPosts.slice(0, visibleCount).map((post) => (
            <div
              key={post.id}
              className="blog-card"
              onClick={() => handleCardClick(post)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === "Enter") handleCardClick(post); }}
            >
              <div className="blog-card-image">
                <img src={post.image} alt={t(post.titleKey)} />
              </div>
              <div className="blog-card-content">
                <div className="blog-card-meta">
                  <span className="date">{post.date}</span>
                  <span className="category">{t("blog.category")}</span>
                </div>
                <h3 className="blog-card-title">{t(post.titleKey)}</h3>
                <span className="read-more">{t("blog.readMore")}</span>
              </div>
            </div>
          ))}
        </div>

        {blogPosts.length > 6 && (
          <div className="load-more">
            <button className="load-more-btn" onClick={handleLoadMore}>
              {visibleCount === blogPosts.length ? t("blog.hide") : t("blog.showMore")}
            </button>
          </div>
        )}
      </div>

      {/* MODAL */}
      {showModal && selectedBike && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{t(selectedBike.titleKey)}</h2>
              <button className="modal-close" onClick={closeModal}>×</button>
            </div>
            <div className="modal-body">
              <div className="modal-image">
                <img src={selectedBike.image} alt={t(selectedBike.titleKey)} />
              </div>
              <div className="modal-info">
                <div className="modal-meta">
                  <span className="modal-date">{selectedBike.date}</span>
                  <span className="modal-category">{t("blog.category")}</span>
                </div>
                <p>{t(selectedBike.fullDescriptionKey)}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <Logo />
      <Contact />
    </section>
  );
};

export default BlogSection;
