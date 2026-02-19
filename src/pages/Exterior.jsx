import React from "react";
import { Link } from "react-router-dom";
import "./Exterior.css";

const exteriorStyles = [
  { title: "Modern Exterior", image: "ex1.jpg", text: "Sleek lines, flat roofs and elegant clean appearance." },
  { title: "Classic Exterior", image: "ex2.jpeg", text: "Timeless arches, decorative pillars and royal elevation." },
  { title: "Luxury Exterior", image: "ex3.jpg", text: "High-end materials, bold lighting and rich premium detailing." },
  { title: "Minimal Exterior", image: "ex4.jpg", text: "Simple colours, flat textures and peaceful architecture." },
  { title: "Scandinavian Exterior", image: "ex5.jpg", text: "Wooden touches, soft shapes and natural beauty." },
  { title: "Rustic Exterior", image: "ex6.jpg", text: "Stone walls, earthy tones and nature-inspired charm." },
  { title: "Industrial Exterior", image: "ex7.jpg", text: "Raw textures, metal structures and bold geometry." },
  { title: "Villa Exterior", image: "ex8.avif", text: "Large windows, open spaces and luxurious villa appeal." },
  { title: "Tropical Exterior", image: "ex9.jpg", text: "Wooden shades, greenery and airy tropical style." },
  { title: "Mediterranean Exterior", image: "ex10.jpg", text: "White walls, blue tones and coastal-inspired elegance." },
  { title: "Spanish Exterior", image: "ex11.jpg", text: "Arched windows, clay roofs and warm antique style." },
  { title: "Contemporary Exterior", image: "ex12.jpg", text: "Trendy shapes, unique slopes and modern artistry." },
  { title: "Farmhouse Exterior", image: "ex13.webp", text: "Wood textures, soft whites and countryside charm." },
  { title: "Japanese Exterior", image: "ex14.jpg", text: "Wooden panels, nature integration and peaceful design." },
  { title: "Traditional Indian Exterior", image: "ex15.webp", text: "Stone carvings, cultural art and detailed elevation." }
];

const Exterior = () => {
  return (
    <>
      <section className="exterior-hero">
        <div className="exterior-overlay"></div>
        <div className="exterior-content">
          <h1>Exterior Designs That Define Your Home</h1>
          <p>
            Your home's exterior is the first impression you give to the world - style,
            personality, and identity. Haveeque helps you craft the perfect outer look
            with professional accuracy.
          </p>
        </div>
      </section>

      <section className="exterior-intro">
        <h2>What is Exterior Design?</h2>
        <p>
          Exterior design is not just walls and paint - it is the visual identity of your
          home. From architectural shapes to wall textures, materials, lighting, roofs,
          and outdoor elements, every part comes together to create a stunning look.
        </p>
        <p>
          With Haveeque, you get multiple styles, ideas, and design solutions that match
          your lifestyle, environment, and taste. Build confidently with professional-level
          visualization tools.
        </p>
      </section>

      <section className="why-exterior">
        <h2>Why Exterior Design Matters?</h2>
        <div className="why-box">
          <p>
            A well-designed exterior increases house value, improves durability, and builds
            a strong impression. It protects your home from weather and brings structure,
            elegance, and long-lasting beauty.
          </p>
          <p>
            The right exterior improves lighting, privacy, airflow, and energy efficiency.
            Haveeque helps you compare styles, materials, and colours easily before starting
            real construction.
          </p>
        </div>
      </section>

      <section className="exterior-cards">
        <h2 className="section-title">Popular Exterior Styles</h2>

        <div className="card-row">
          {exteriorStyles.map((style) => (
            <article className="design-card" key={style.title}>
              <img src={style.image} alt={style.title} />
              <h3>{style.title}</h3>
              <p>{style.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="custom-exterior">
        <div className="custom-exterior-content">
          <h2>Turn Your Exterior Dream Into Reality</h2>
          <p>
            Every house deserves a powerful first impression. With Haveeque, you can design
            your exterior exactly as you imagine - from paint selection, wall texture,
            materials, entrance style, lighting setup, balcony look, roofing patterns and
            even modern elevation planning.
          </p>
          <p>
            Our expert designers give you personalised recommendations based on your
            preferences, budget and architectural style. Whether it is modern, luxury,
            minimal, classic, or a bold statement look - we transform your ideas into
            a stunning real-life design.
          </p>

          <Link to="/customize" className="custom-btn">
            Let's Build Your Perfect Exterior
          </Link>
        </div>

        <div className="custom-exterior-image">
          <img src="/ext.webp" alt="Exterior customization" />
        </div>
      </section>
    </>
  );
};

export default Exterior;
