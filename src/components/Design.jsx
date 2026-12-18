export default function Design() {
    const designs = [
        {
            title: "Typography Studies",
            description: "Typography",
            image: ""
        },
        {
            title: "Poster Design",
            description: "Graphic Design",
            image: ""
        },
        {
            title: "Visual Explorations",
            description: "Creative Coding",
            image: ""
        }
    ];

    return (
        <section id="design" className="design">
            <h2 className="section-heading"> <span className="section-number">04 / </span> Design Archive </h2>
        
            <p className="section-subheading">
                A collection of my explorations in typography,
                visual design, and creative coding.
            </p>

            <div className="design-grid">
                {designs.map((design, index) => (
                    <div className="design-card" key={index}>
                        <div className="design-image">
                            {design.image && (
                                <img src={design.image} alt={design.title} />
                            )}
                        </div>

                        <div className="design-info">
                            <h3>{design.title}</h3>
                            <span>{design.category}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}