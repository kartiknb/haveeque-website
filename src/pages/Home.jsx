import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <h1>Create Your Dream Home Online</h1>
        <p>Use our powerful 2D & 3D design tools to build your perfect home layout.</p>
      </section>

      {/* Features */}
      <section className="features">
        <h2>
          <i className="fa-solid fa-gear"></i> Key Features
        </h2>
        <div className="feature-box">
          <div className="card">
            <i className="fa-solid fa-cube card-icon"></i>
            <p>2D & 3D Home Design</p>
          </div>
          <div className="card">
            <i className="fa-solid fa-object-group card-icon"></i>
            <p>Drag & Drop Builder</p>
          </div>
          <div className="card">
            <i className="fa-solid fa-calculator card-icon"></i>
            <p>Smart Cost Estimator</p>
          </div>
          <div className="card">
            <i className="fa-solid fa-helmet-safety card-icon"></i>
            <p>Architect Support</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="hiw-container">
          <h2 className="hiw-title">How It Works</h2>
          <p className="hiw-subtitle">A simple and smart workflow to design your home online</p>

          <div className="hiw-flex">
            <div className="hiw-image-box">
              <img
                src="/WhatsApp Image 2025-11-14 at 18.50.20_ba6102dc.jpg"
                alt="How it works diagram"
                className="hiw-image"
              />
            </div>

            <div className="hiw-steps">
              <div className="step-card">
                <i className="fa-solid fa-border-all step-icon"></i>
                <h3>Choose a Layout</h3>
                <p>Select your preferred home structure from ready styles.</p>
              </div>
              <div className="step-card">
                <i className="fa-solid fa-pencil-ruler step-icon"></i>
                <h3>Customize Rooms</h3>
                <p>Edit room sizes, furniture and plan your dream interior.</p>
              </div>
              <div className="step-card">
                <i className="fa-solid fa-cube step-icon"></i>
                <h3>View in 3D</h3>
                <p>Switch instantly to realistic 3D mode with full visuals.</p>
              </div>
              <div className="step-card">
                <i className="fa-solid fa-download step-icon"></i>
                <h3>Download & Build</h3>
                <p>Get your blueprint and start building your perfect home.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="h-services">
        <h2 className="services-title">Explore Our Smart Home Tools</h2>
        <p className="services-subtitle">
          Everything you need to design, visualize and build your dream home.
        </p>

        <div className="service-wrapper">
          <div className="service-card">
            <img src="/kitchen.avif" className="service-img" alt="Modern Kitchen" />
            <h3 className="service-heading">Smart Interior Planner</h3>
            <p className="service-text">
              Design every corner of your home using our intelligent planning tools. Create
              perfect room layouts, choose materials and experiment with styles instantly.
            </p>
          </div>
          <div className="service-card">
            <img src="/house.png" className="service-img" alt="House Exterior AI" />
            <h3 className="service-heading">AI Exterior Creator</h3>
            <p className="service-text">
              Transform your home's outer appearance with powerful AI. Generate modern designs,
              color schemes, textures and full exterior models rapidly.
            </p>
          </div>
          <div className="service-card">
            <img
              src="/free-photo-of-empty-room-with-wooden-floor.jpeg"
              className="service-img"
              alt="Empty Room"
            />
            <h3 className="service-heading">Space Filling Assistant</h3>
            <p className="service-text">
              Get furniture suggestions and decor ideas tailored to your room. Simply upload a
              photo and receive the best arrangement recommendations.
            </p>
          </div>
        </div>
      </section>

      {/* Premium Slider Section */}
      <section className="premium-slider-section">
        <h4 className="premium-sub">EXPLORE SIGNATURE HOME THEMES</h4>
        <h2 className="premium-title">
          A Curated Collection <span>Crafted for Visionaries</span>
        </h2>
        <p className="premium-desc">
          Browse through hand-picked interior and exterior categories designed to spark ideas. Each
          theme blends aesthetics with modern architectural taste so you can build the perfect space
          on Haveeque.
        </p>
        {/* Slider cards omitted for brevity; you can include them here */}
      </section>

      {/* Single Premium Section */}
      <section className="single-premium">
        <div className="single-container">
          <img src="/give.webp" className="single-img" alt="Why Choose Haveeque" />
          <div className="single-text">
            <h2>Why Choose Haveeque?</h2>
            <p>
              Haveeque gives you a seamless home-design experience by combining powerful technology
              with an interface anyone can use...
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
