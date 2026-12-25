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

export default function Design() {
    return (
        <section id="design" className="design">

            <h2 className="section-heading">
                <span className="section-number">04 / </span>
                Design Archive
            </h2>

            <p className="section-subheading">
                A collection of my explorations in visual design,
                typography, photography, and creative coding.
            </p>

            <div className="heading-divider">
                <span className="divider-line"></span>
            </div>

            <div className="design-grid">

                <div className="design-column">
                    <DesignCard
                        title="Lollapalooza"
                        category="DES208 / typography poster studies"
                        images={typography}
                        ratio="10 / 16"
                    />

                    <DesignCard
                        title="The Neighbourhood"
                        category="Personal / Graphic Design"
                        image={noImg}
                        ratio="3 / 4"
                    />
                </div>

                <div className="design-column">
                    <DesignCard
                        title="Selected Photography"
                        category="DES160 / Photography"
                        images={photography}
                        ratio="4 / 3"
                    />

                    <DesignCard
                        title="Logo in Motion"
                        category="Personal / Creative Coding"
                        image={noImg}
                        ratio="1 / 1"
                    />
                </div>

                <div className="design-column">
                    <DesignCard
                        title="Game of Life"
                        category="DES255 / computational design poster series"
                        images={gameoflife}
                        ratio="10 / 16"
                    />

                    <DesignCard
                        title="Flower Bloom"
                        category="DES150 / Motion Design"
                        image={noImg}
                        ratio="1 / 1"
                    />
                </div>

            </div>
        </section>
    );
}