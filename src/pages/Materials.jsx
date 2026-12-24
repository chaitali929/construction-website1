import { Link } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import "../styles/Materials.css";
import { Helmet } from "react-helmet-async";
import Bamboo from "../assets/Bamboo1.png";
import Bamboo2 from "../assets/bamboo2.JPG";
import Bamboo3 from "../assets/bamboo3.JPG";
import Bamboo4 from "../assets/bamboo4.JPG";
import Bamboo5 from "../assets/bamboo5.jpg";
import Bamboo6 from "../assets/bamboo6.jpg";
import Bamboo7 from "../assets/bamboo7.jpg";

import Gisheet from "../assets/Gi sheets1.png";
import Gisheet2 from "../assets/gisheet2.JPG";
import Gisheet3 from "../assets/gisheet3.JPG";
import Gisheet4 from "../assets/gisheet4.PNG";
import Gisheet5 from "../assets/gisheet5.png";

import Munda from "../assets/Munda1.png";
import Munda2 from "../assets/Munda2.JPG";
import Munda3 from "../assets/Munda3.JPG";
import Munda4 from "../assets/Munda4.JPG";
import Munda5 from "../assets/Munda5.jpg";

import Silverwood from "../assets/Silverwood_material.png";
import Silverwood2 from "../assets/silverwood2.JPG";
import Silverwood3 from "../assets/silverwood3.JPG";
import Silverwood4 from "../assets/silverwood4.jpg";
import Silverwood5 from "../assets/silverwood5.jpg";
import Silverwood6 from "../assets/silverwood6.jpg";
import Silverwood7 from "../assets/silverwood7.jpg";

import Plywood from "../assets/Plywood_pf_mf.png";
import Plywood2 from "../assets/plywood2.JPG";
import Plywood3 from "../assets/plywood3.JPG";
import Plywood4 from "../assets/plywood4.jpg";
import Plywood5 from "../assets/plywood5.jpeg";
import { useLocation } from "react-router-dom";

function Materials() {
  const location = useLocation();
  const products = [
    {
       id: "bamboo",
      name: "Bamboo",
      size: "2ft – 24ft",
      image: Bamboo,
      gallery: [Bamboo2, Bamboo3, Bamboo4, Bamboo5, Bamboo6, Bamboo7],
      desc: "Strong, flexible, and eco-friendly bamboo is widely used for scaffolding and construction support. Its high strength and lightweight nature make it easy to handle and install. Bamboo is durable, reusable, and cost-effective, making it ideal for temporary structures. It is also a sustainable, renewable material trusted by builders for safe and reliable construction projects."
    },
    {
      id: "gi-sheet",
      name: "G.I Sheet",
      size: "8ft – 12ft",
      image: Gisheet,
      gallery: [Gisheet2, Gisheet3, Gisheet4, Gisheet5],
      desc: "Galvanized Iron (GI) Sheets are widely used for roofing, cladding, and industrial construction. Coated with zinc, they offer excellent resistance to rust, corrosion, and harsh weather conditions. Their high durability, low maintenance, and long lifespan make them a cost-effective choice for residential, commercial, and industrial buildings. Strong and reliable, GI sheets provide lasting protection and a clean, modern finish"
    },
    {
      id: "munda",
      name: "Munda (Casuarina pole)",
      size: "8ft – 20ft",
      image: Munda,
      gallery: [Munda2, Munda3, Munda4, Munda5],
      desc: "Wooden Poles are heavy-duty support materials widely used for shuttering, scaffolding, and construction work. Known for their excellent strength and load-bearing capacity, they provide stable support during building projects. Durable and reliable, wooden poles are ideal for temporary structures and are trusted by contractors for safe and efficient site operations."

    },
    {
      id: "silver-wood",
      name: "Silver Wood",
      size: "4×1.5, 6×1.5, 4×3",
      image: Silverwood,
      gallery: [Silverwood2, Silverwood3, Silverwood4, Silverwood5, Silverwood6, Silverwood7],
      desc: "Premium Silver Wood is widely used for framing, shuttering, and structural construction work. Known for its strength, durability, and smooth finish, it is ideal for a wide range of residential, commercial, and industrial projects. Carefully selected for quality, it offers excellent stability, long-lasting performance, and reliable support for all types of construction applications."

    },
 {
  id: "shuttering-plywood",
  name: "Shuttering plywood PF grade / MR grade",
  image: Plywood,
  gallery: [Plywood2, Plywood3, Plywood4, Plywood5, Plywood],
  desc: "High-quality plywood designed for shuttering, interior applications, and construction projects. Engineered for strength and durability, it offers excellent load-bearing capacity and reliable performance. Its water-resistant properties make it suitable for demanding environments, while the smooth surface ensures a clean finish. Ideal for residential, commercial, and industrial use, it is a dependable choice for heavy-duty applications."
}
  ];

  // ── Lightbox state ──
  const [lightbox, setLightbox] = useState(null); // { productIndex, slideIndex }

  const openLightbox = (productIndex) => {
    setLightbox({ productIndex, slideIndex: 0 });
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = useCallback(() => {
    setLightbox(null);
    document.body.style.overflow = "";
  }, []);

  const prevSlide = useCallback(() => {
    setLightbox((prev) => ({
      ...prev,
      slideIndex:
        (prev.slideIndex - 1 + products[prev.productIndex].gallery.length) %
        products[prev.productIndex].gallery.length,
    }));
  }, [products]);

  const nextSlide = useCallback(() => {
    setLightbox((prev) => ({
      ...prev,
      slideIndex:
        (prev.slideIndex + 1) % products[prev.productIndex].gallery.length,
    }));
  }, [products]);

  // Keyboard navigation
  useEffect(() => {
    if (!lightbox) return;
    const handleKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightbox, closeLightbox, prevSlide, nextSlide]);


  const activeProd = lightbox ? products[lightbox.productIndex] : null;

  useEffect(() => {
  if (location.hash) {
    const element = document.querySelector(location.hash);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
      });
    }
  }
}, [location]);

  return (
    <>
    <Helmet>
<title>
  Shuttering Plywood, Silver Wood, Bamboo & Building Materials in Kalyan
</title>

<meta
  name="description"
  content="Explore our range of shuttering plywood, centring materials, silver wood, bamboo, GI sheets, timber wood and construction materials. Trusted building material supplier in Kalyan since 1984."
/>

<link
  rel="canonical"
  href="https://abdulhamidtimbermart.in/materials"
/>

</Helmet>
    <div className="catalog-page">

      {/* HERO */}
     <section className="catalog-hero">
  <span>OUR INVENTORY</span>

<h1>
  Quality Building Materials for Residential & Commercial Projects
</h1>

  <p>
    Explore our extensive collection of construction and timber materials,
    including Shuttering plywood PF grade / MR grade, Silver Wood, bamboo,
    and G.I. sheets. We combine quality products, dependable service,
    and decades of expertise to support projects of every scale.
  </p>
</section>

      {/* PRODUCTS */}
      <section className="catalog-showcase">
        {products.map((item, index) => (
          <div
          id={item.id}
            className={`catalog-item ${index % 2 === 1 ? "catalog-reverse" : ""}`}
            key={index}
          >
            <div className="catalog-image">
              {/* Clickable image — opens lightbox */}
              <img
                src={item.image}
                alt={item.name}
                onClick={() => openLightbox(index)}
                style={{ cursor: "zoom-in" }}
                title="Click to view more images"
              />

              <div className="catalog-number">
                {String(index + 1).padStart(2, "0")}
              </div>

             {item.size && (
  <div className="catalog-size">
    {item.size}
  </div>
)}

              {/* Small hint badge */}
              <div className="catalog-view-more" onClick={() => openLightbox(index)}>
                <span>⊕ View Gallery</span>
              </div>
            </div>

            <div className="catalog-content">
              <span>Construction Grade Material</span>
              <h2>{item.name}</h2>
              <p>{item.desc}</p>
              <Link to="/contact" className="catalog-btn">
                Request Quote
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* ── LIGHTBOX MODAL ── */}
      {lightbox && activeProd && (
        <div className="lb-overlay" onClick={closeLightbox}>
          <div className="lb-modal" onClick={(e) => e.stopPropagation()}>

            {/* Close */}
            <button className="lb-close" onClick={closeLightbox} aria-label="Close gallery">
              ✕
            </button>

            {/* Header */}
            <div className="lb-header">
              <h3>{activeProd.name}</h3>
              <span>{lightbox.slideIndex + 1} / {activeProd.gallery.length}</span>
            </div>

            {/* Image stage */}
            <div className="lb-stage">
              <button className="lb-arrow lb-prev" onClick={prevSlide} aria-label="Previous image">
                ‹
              </button>

              <div className="lb-img-wrap">
                {activeProd.gallery.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`${activeProd.name} view ${i + 1}`}
                    className={`lb-slide ${i === lightbox.slideIndex ? "lb-slide--active" : ""}`}
                  />
                ))}
              </div>

              <button className="lb-arrow lb-next" onClick={nextSlide} aria-label="Next image">
                ›
              </button>
            </div>

            {/* Dot indicators */}
            <div className="lb-dots">
              {activeProd.gallery.map((_, i) => (
                <button
                  key={i}
                  className={`lb-dot ${i === lightbox.slideIndex ? "lb-dot--active" : ""}`}
                  onClick={() => setLightbox((prev) => ({ ...prev, slideIndex: i }))}
                  aria-label={`Go to image ${i + 1}`}
                />
              ))}
            </div>

          </div>
        </div>
      )}

      

    </div>
    </>
  );
}

export default Materials;
