import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Paint.css";

const paintTypes = [
  ["Emulsion Paint", "Durable, washable and perfect for modern interiors."],
  ["Distemper", "Budget-friendly for basic walls."],
  ["Texture Paint", "Creates premium stone, sand and marble effects."],
  ["Enamel Paint", "Gloss finish ideal for metal, doors and windows."],
  ["Primer", "Brightens wall colour and gives a smooth base."],
  ["Anti-Damp Paint", "Prevents water marks and fungus."],
  ["Exterior Weather Coat", "Protects outside walls from UV and rainfall."],
];

const finishTypes = [
  ["Matte", "Soft, non-shiny, hides imperfections."],
  ["Satin", "Light shine and smooth texture."],
  ["Glossy", "High shine and easy to clean."],
  ["Eggshell", "Luxurious soft finish."],
  ["Metallic", "Premium shine with artistic shading."],
  ["Velvet", "Rich matte-silk appearance."],
];

const getAIRecommendation = (value) => {
  const text = value.toLowerCase();
  if (text.includes("peace")) return "Sky Blue, Mint, Lavender";
  if (text.includes("luxury")) return "Royal Blue with Gold accents";
  if (text.includes("energy")) return "Bright Yellow or Orange";
  if (text.includes("kids")) return "Pastels, Sky Blue, Peach";
  if (text.includes("bedroom")) return "Beige, Lavender, Grey";
  return "Try Pastel Mint or Cream - safe for any room.";
};

const Paint = () => {
  const [aiInput, setAiInput] = useState("");
  const [aiResult, setAiResult] = useState("");

  const handleSuggest = () => {
    setAiResult(getAIRecommendation(aiInput));
  };

  const handleEnter = (event) => {
    if (event.key === "Enter") {
      handleSuggest();
    }
  };

  return (
    <>
      <section className="paint-hero">
        <div className="overlay"></div>
        <div className="hero-content">
          <h1>Paint and Finishes</h1>
          <p>Your walls define your mood, culture and lifestyle. Choose the perfect colours with confidence.</p>
        </div>
      </section>

      <section className="intro-section">
        <h2>Why Paint Matters</h2>
        <p>
          Paint is not just colour - it is a mood setter, a cultural expression, and a way of shaping the environment
          you live in. The right shade can make a home peaceful, luxurious, energetic, or relaxing. At Haveeque, we
          help you select shades, textures, and finishes that perfectly match your lifestyle.
        </p>
      </section>

      <section className="paint-types">
        <h2>Types of Wall Paints</h2>
        <div className="paint-grid">
          {paintTypes.map(([title, text]) => (
            <div className="p-card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="finish-types">
        <h2>Paint Finishes</h2>
        <div className="finish-grid">
          {finishTypes.map(([title, text]) => (
            <div className="f-card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="textures">
        <h2>Popular Wall Textures</h2>
        <div className="texture-grid">
          <div className="tx-card"><img src="/pp1.png" alt="Sand Texture" /><h3>Sand Texture</h3></div>
          <div className="tx-card"><img src="/pp2.jpg" alt="Stone Texture" /><h3>Stone Texture</h3></div>
          <div className="tx-card"><img src="/pp3.jpg" alt="Marble Effect" /><h3>Marble Effect</h3></div>
          <div className="tx-card"><img src="/pp4.webp" alt="Cloudy Finish" /><h3>Cloudy Finish</h3></div>
          <div className="tx-card"><img src="/pp5.jpg" alt="Metallic Wave" /><h3>Metallic Wave</h3></div>
        </div>
      </section>

      <section className="mood-guide">
        <h2>Colours Based on Mood</h2>
        <div className="mood-grid">
          <div className="m-card"><h3>Peace</h3><p>Sky blue, Lavender, Mint</p></div>
          <div className="m-card"><h3>Energy</h3><p>Yellow, Orange, Neon lime</p></div>
          <div className="m-card"><h3>Luxury</h3><p>Royal blue, Gold, Burgundy</p></div>
          <div className="m-card"><h3>Relaxation</h3><p>Sage, White, Warm grey</p></div>
          <div className="m-card"><h3>Creativity</h3><p>Peach, Coral, Teal</p></div>
        </div>
      </section>

      <section className="culture-guide">
        <h2>Colours Based on Culture</h2>
        <div className="culture-grid">
          <div className="c-card"><h3>Indian</h3><p>Yellow, Red, Blue, Sandalwood</p></div>
          <div className="c-card"><h3>Western Modern</h3><p>White, Grey, Pastels</p></div>
          <div className="c-card"><h3>Arabic</h3><p>Gold, Turquoise, Copper</p></div>
          <div className="c-card"><h3>Japanese</h3><p>Soft wood, Stone grey, Green</p></div>
          <div className="c-card"><h3>Scandinavian</h3><p>White, Beige, Blue</p></div>
        </div>
      </section>

      <section className="room-guide">
        <h2>Room-Based Colour Suggestions</h2>
        <div className="room-grid">
          <div className="r-card"><h3>Bedroom</h3><p>Lavender, Beige, Pastel blue</p></div>
          <div className="r-card"><h3>Living Room</h3><p>Cream, Grey, Warm yellow</p></div>
          <div className="r-card"><h3>Kitchen</h3><p>Olive, White, Pistachio</p></div>
          <div className="r-card"><h3>Kids Room</h3><p>Sky blue, Pastels, Peach</p></div>
          <div className="r-card"><h3>Pooja Room</h3><p>Yellow, Sandalwood, White</p></div>
        </div>
      </section>

      <section className="vastu-guide">
        <h2>Vastu Shastra Colour Guide</h2>
        <div className="vastu-grid">
          <div className="v-card"><h3>North</h3><p>Green, Pistachio</p></div>
          <div className="v-card"><h3>South</h3><p>Red, Orange</p></div>
          <div className="v-card"><h3>East</h3><p>Blue, White</p></div>
          <div className="v-card"><h3>West</h3><p>Grey, Silver</p></div>
          <div className="v-card"><h3>Master Bedroom</h3><p>Brown, Cream</p></div>
          <div className="v-card"><h3>Kids</h3><p>Light green, Yellow</p></div>
        </div>
      </section>

      <section className="budget">
        <h2>Budget Based Paint Solutions</h2>
        <div className="budget-grid">
          <div className="bgt-card"><h3>Low Budget</h3><p>Distemper, Simple tones</p></div>
          <div className="bgt-card"><h3>Medium</h3><p>Emulsion, Accent texture wall</p></div>
          <div className="bgt-card"><h3>Premium</h3><p>Velvet, Metallic, Designer walls</p></div>
        </div>
      </section>

      <section className="brands">
        <h2>Best Paint Brands</h2>
        <div className="brand-grid">
          <div className="bd-card"><h3>Asian Paints</h3><p>Best for interior walls.</p></div>
          <div className="bd-card"><h3>Dulux</h3><p>Best shade accuracy.</p></div>
          <div className="bd-card"><h3>Berger</h3><p>Great for texture work.</p></div>
          <div className="bd-card"><h3>Nerolac</h3><p>Best enamel and metal work.</p></div>
          <div className="bd-card"><h3>Indigo</h3><p>Weatherproof exterior paint.</p></div>
          <div className="bd-card"><h3>JSW Paints</h3><p>Eco-friendly modern shades.</p></div>
        </div>
      </section>

      <section className="palette">
        <h2>Colour Palette Preview</h2>
        <div className="palette-row">
          <div className="clr" style={{ background: "#1e90ff" }}></div>
          <div className="clr" style={{ background: "#ffeb3b" }}></div>
          <div className="clr" style={{ background: "#ff6f61" }}></div>
          <div className="clr" style={{ background: "#673ab7" }}></div>
          <div className="clr" style={{ background: "#4caf50" }}></div>
        </div>
      </section>

      <section className="ai-selector">
        <h2>AI Paint Recommender</h2>
        <p>Tell your mood or room, and our AI suggests the perfect colour.</p>

        <input
          type="text"
          id="aiInput"
          value={aiInput}
          onChange={(event) => setAiInput(event.target.value)}
          onKeyDown={handleEnter}
          placeholder="Example: I want peaceful wall"
        />
        <button type="button" onClick={handleSuggest}>Suggest Colour</button>
        <p id="aiResult">{aiResult}</p>
      </section>

      <section className="cta-section">
        <h2>Ready to Paint Your Dream Home?</h2>
        <p>Preview colours in 3D and customize every wall beautifully.</p>
        <Link to="/contact" className="cta-btn">Start Paint Customization</Link>
      </section>
    </>
  );
};

export default Paint;
