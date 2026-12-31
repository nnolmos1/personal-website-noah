import { useState } from "react";

export default function DesignCard({ description, image, images, ratio, embed }) {
    const slides = images || [image];
    const [current, setCurrent] = useState(0);

    function nextSlide() {
        setCurrent((current + 1) % slides.length);
    }

    function prevSlide() {
        setCurrent((current - 1 + slides.length) % slides.length);
    }

    return (
        <div className="design-card" data-reveal="design" style={{ aspectRatio: ratio }}>
            {embed ? (
                <iframe
                    src={embed}
                    title={description}
                    loading="lazy"
                    allow="autoplay"
                />
            ) : (
                <img src={slides[current]} alt={description} />
            )}
            <div className="design-overlay">
                <p>{description}</p>
            </div>

            {slides.length > 1 && (
                <>
                    <button
                        className="slide-prev"
                        onClick={prevSlide}
                        aria-label="Previous image"
                    >
                        ‹
                    </button>

                    <button
                        className="slide-next"
                        onClick={nextSlide}
                        aria-label="Next image"
                    >
                        ›
                    </button>

                    <span className="slide-counter">
                        {current + 1} / {slides.length}
                    </span>
                </>
            )}
        </div>
    );
}