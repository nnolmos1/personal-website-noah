import DesignCard from "./DesignCard";
import noImg from "../images/noimage.png";

const photography = Object.values(
    import.meta.glob("../images/design/photography/*.webp", {
        eager: true,
        import: "default"
    })
);

const gameoflife = Object.values(
    import.meta.glob("../images/design/gameoflife/*.webp", {
        eager: true,
        import: "default"
    })
);

const typography = Object.values(
    import.meta.glob("../images/design/typography/*.webp", {
        eager: true,
        import: "default"
    })
);
const flowerbloom = Object.values(
    import.meta.glob("../images/design/motion/*.webp", {
        eager: true,
        import: "default"
    })
);

export default function Design() {
    return (
        <section id="design" className="design">

            <h2 className="section-heading" data-reveal="">
                <span className="section-number">04 / </span>
                Design Archive
            </h2>

            <p className="section-subheading" data-reveal="">
                A collection of design works across typography, photography, graphic design, and more.
            </p>

            <div className="heading-divider" data-reveal="">
                <span className="divider-line"></span>
            </div>

            <div className="design-grid">

                <div className="design-column">
                    <DesignCard
                        description="DES208 / lollapalooza typography poster studies"
                        images={typography}
                        ratio="10 / 16"
                    />

                    <DesignCard
                        description="Personal / graphic design"
                        image={noImg}
                        ratio="3 / 4"
                    />
                </div>

                <div className="design-column">
                    <DesignCard
                        description="DES160 / selected photography"
                        images={photography}
                        ratio="4 / 3"
                    />

                    <DesignCard
                        description="DES255 / interactive logo study via p5.js"
                        embed="https://editor.p5js.org/nolmo/embed/cA1mPLcY2"
                        ratio="1 / 1"
                    />
                </div>

                <div className="design-column">
                    <DesignCard
                        description="DES255 / game of life poster series via various printing methods"
                        images={gameoflife}
                        ratio="10 / 16"
                    />

                    <DesignCard
                        description="DES150 / motion design"
                        images={flowerbloom}
                        ratio="1 / 1"
                    />
                </div>

            </div>
        </section>
    );
}