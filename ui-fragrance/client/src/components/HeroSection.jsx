import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './HeroSection.css';

const slides = [
  {
    name: 'Morning Dew',
    eyebrow: 'The art of smelling unforgettable',
    edition: 'UI Perfumes / No. 01',
    title: <>Luxury &amp; long-lasting<br /><em>perfumes in Pakistan</em></>,
    description:
      'Meet Morning Dew. A fresh, delicate scent inspired by the quiet beauty of a new day.',
    image: '/IMG_1551.jpeg',
    imageAlt: 'Morning Dew perfume bottle',
    cta: 'Explore Morning Dew',
    detail: 'Fresh & botanical',
  },
  {
    name: 'Rose Noir',
    eyebrow: 'A signature made to linger',
    edition: 'UI Perfumes / No. 02',
    title: <>Leave a little<br /><em>mystery behind</em></>,
    description:
      'Meet Rose Noir. A deep, captivating fragrance for evenings that deserve to be remembered.',
    image: '/IMG_1552.jpeg',
    imageAlt: 'Rose Noir perfume bottle',
    cta: 'Discover Rose Noir',
    detail: 'Deep & mysterious',
  },
  {
    name: 'Aethel',
    eyebrow: 'Find your unforgettable',
    edition: 'UI Perfumes / No. 03',
    title: <>A softer kind<br /><em>of statement</em></>,
    description:
      'Meet Aethel. A graceful floral fragrance with a confident, captivating finish.',
    image: '/IMG_1553.jpeg',
    imageAlt: 'Aethel perfume bottle',
    cta: 'Discover Aethel',
    detail: 'Floral & captivating',
  },
];

const AUTOPLAY_INTERVAL = 6500;

function Arrow({ direction = 'next' }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {direction === 'previous' ? (
        <path d="M20 12H5m6 6-6-6 6-6" />
      ) : (
        <path d="M4 12h15m-6-6 6 6-6 6" />
      )}
    </svg>
  );
}

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = slides[activeIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, AUTOPLAY_INTERVAL);

    return () => window.clearInterval(timer);
  }, []);

  const showSlide = (index) => {
    setActiveIndex((index + slides.length) % slides.length);
  };

  return (
    <section
      className="scent-hero"
      aria-roledescription="carousel"
      aria-label="Featured fragrances"
    >
      <div className="scent-hero__layout">
        <div className="scent-hero__story">
          <div className="scent-hero__eyebrow">
            <span className="scent-hero__eyebrow-line" />
            {slide.eyebrow}
          </div>

          <div className="scent-hero__copy" key={slide.name}>
            <p className="scent-hero__edition">{slide.edition}</p>
            <h1 id="hero-title">{slide.title}</h1>
            <p className="scent-hero__intro">{slide.description}</p>
            <Link className="scent-hero__button" to="/shop">
              {slide.cta}
              <span className="scent-hero__button-arrow">
                <Arrow />
              </span>
            </Link>
          </div>

          <div className="scent-hero__story-footer">
            <span>Made to be remembered</span>
            <span>50 ml / Eau de Parfum</span>
          </div>
        </div>

        <div className="scent-hero__product">
          <div className="scent-hero__product-top">
            <span>Collection / {slide.name}</span>
            <span>{String(activeIndex + 1).padStart(2, '0')} — 03</span>
          </div>

          <div className="scent-hero__showcase">
            <img
              key={slide.image}
              className="scent-hero__image"
              src={slide.image}
              alt={slide.imageAlt}
              fetchpriority={activeIndex === 0 ? 'high' : 'auto'}
            />
          </div>

          <div className="scent-hero__controls">
            <div className="scent-hero__scent-note">
              <span>The scent</span>
              <strong>{slide.detail}</strong>
            </div>

            <div className="scent-hero__navigation">
              <button
                className="scent-hero__control"
                type="button"
                aria-label="Previous fragrance"
                onClick={() => showSlide(activeIndex - 1)}
              >
                <Arrow direction="previous" />
              </button>
              <div className="scent-hero__indicators" aria-label="Choose a slide">
                {slides.map((item, index) => (
                  <button
                    key={item.name}
                    className={`scent-hero__indicator${index === activeIndex ? ' is-active' : ''}`}
                    type="button"
                    aria-label={`Show slide ${index + 1}: ${item.name}`}
                    aria-current={index === activeIndex ? 'true' : undefined}
                    onClick={() => showSlide(index)}
                  />
                ))}
              </div>
              <button
                className="scent-hero__control"
                type="button"
                aria-label="Next fragrance"
                onClick={() => showSlide(activeIndex + 1)}
              >
                <Arrow />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
