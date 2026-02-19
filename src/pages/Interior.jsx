import React from "react";
import { Link } from "react-router-dom";
import "./Interior.css";

const interiorCards = [
  { title: "Modern Interior", image: "modern living.jpg", text: "Sleek designs, clean geometry, soft tones and smart space management." },
  { title: "Classic Interior", image: "classic and royal.jpg", text: "Royal textures, rich wood, and traditional elegance with timeless beauty." },
  { title: "Luxury Interior", image: "luxury rooms.jpg", text: "Premium marble, elite lighting, gold accents and luxurious finishing." },
  { title: "Minimal Interior", image: "mini.jpg", text: "Simple colour palette, soft lighting and clutter-free peaceful spaces." },
  { title: "Scandinavian Interior", image: "calm.jpg", text: "Bright whites, natural textures and cozy modern comfort." },
  { title: "Rustic Interior", image: "rustic.jpg", text: "Stone walls, wood beams, warm earthy colours and cabin-like charm." },
  { title: "Industrial Interior", image: "industrial.jpg", text: "Exposed brick, metal textures, dark tones and bold urban style." },
  { title: "Futuristic Interior", image: "futuristic.jpg", text: "LED glow, curved surfaces, glass elements and next-gen smart design." },
  { title: "Art Deco Interior", image: "art and deco.webp", text: "Geometric patterns, shiny metals, bold colours and vintage glamour." },
  { title: "Bohemian Interior", image: "bohemin.webp", text: "Creative, colourful, layered fabrics and a naturally artistic feel." },
  { title: "Contemporary Interior", image: "conto.jpg", text: "Latest trends, smooth curves, balanced tones and modern elegance." },
  { title: "Tropical Interior", image: "tropical.jpg", text: "Greens, natural light, wooden decor and fresh beach vibes." },
  { title: "Moroccan Interior", image: "morocaan.jpg", text: "Vibrant patterns, arches, mosaic art and colourful warmth." },
  { title: "Japanese Zen", image: "zen.jpg", text: "Calmness, bamboo textures, natural light and spiritual balance." },
  { title: "Coastal Interior", image: "ciostal.jpg", text: "Soft blues, whites, ocean textures and light breathable spaces." },
  { title: "Vintage Interior", image: "vintage.avif", text: "Retro furniture, old textures, warm lighting and nostalgic atmosphere." },
  { title: "Traditional Indian Interior", image: "indian.webp", text: "Handmade art, wooden carvings, vibrant colours and cultural richness." },
  { title: "Smart Home Interior", image: "smart.jpg", text: "AI lighting, automated spaces, clean layouts and smart luxury." }
];

const bannerImages = ["1.webp", "2.webp", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.webp", "8.avif", "9.jpeg", "10.jpg"];

const Interior = () => {
  return (
    <>
      <section className="interior-hero">
        <div className="overlay"></div>
        <div className="hero-text">
          <h1>Interior That Reflects Who You Are</h1>
          <p>Create warm, modern, and beautiful spaces crafted exactly for your lifestyle.</p>
        </div>
      </section>

      <section className="intro-section">
        <h2>What is Interior Design and Why It Matters?</h2>
        <p>
          Interior design is more than decoration-it is the art of shaping your living space so it feels comfortable,
          stylish, and meaningful. A well-designed interior improves daily living, enhances mood, increases functionality,
          and adds long-term value to your home. Every colour, material, furniture placement, and lighting angle works
          together to create balance and harmony.
        </p>
        <p>
          At Haveeque, we help you explore interiors that match your lifestyle-whether you love peaceful minimalism,
          rich classics, bold modern styles, or futuristic luxury. With our tools, you can preview each design before
          finalising your dream look.
        </p>
      </section>

      <section className="tips">
        <h2>Tips for Choosing the Perfect Interior</h2>
        <div className="tip-box">
          <div className="tip"><i className="fa-solid fa-brush"></i> Select a colour theme that fits your personality.</div>
          <div className="tip"><i className="fa-solid fa-lightbulb"></i> Use lighting to create mood and highlight spaces.</div>
          <div className="tip"><i className="fa-solid fa-chair"></i> Choose furniture that balances comfort and style.</div>
          <div className="tip"><i className="fa-solid fa-border-all"></i> Keep layout simple and functional - avoid clutter.</div>
          <div className="tip"><i className="fa-solid fa-seedling"></i> Add natural elements like plants and wooden textures.</div>
        </div>
      </section>

      <section className="card-row">
        {interiorCards.map((card) => (
          <article className="design-card" key={card.title}>
            <img src={card.image} alt={card.title} />
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </article>
        ))}
      </section>

      <section className="real-people-banner">
        <h2>Real People Living Their Interior Dreams</h2>
        <p>See how beautifully designed interiors create real comfort, joy, and daily happiness.</p>

        <div className="banner-gallery">
          {bannerImages.map((image) => (
            <img key={image} src={image} alt="People using interior" className="banner-img" />
          ))}
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Design Your Dream Interior?</h2>
        <p>Use our tools and create a personalised interior that feels like home.</p>
        <Link to="/customize" className="cta-btn">Customize Your Interior</Link>
      </section>
    </>
  );
};

export default Interior;
