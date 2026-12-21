import { useState } from "react";

export default function DesignCard({ title, category, image, images, ratio }) {
    const slides = images || [image];
    const [current, setCurrent] = useState(0);

    function nextSlide() {
        setCurrent((current + 1) % slides.length);
    }

    function prevSlide() {
        setCurrent((current - 1 + slides.length) % slides.length);
    }

    return (
        <div className="design-card" style={{ aspectRatio: ratio }}>
            <img src={slides[current]} alt={title} />

            <div className="design-overlay">
                <h3>{title}</h3>
                <p>{category}</p>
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