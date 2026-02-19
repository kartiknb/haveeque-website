import React from "react";
import { Link } from "react-router-dom";
import "./About.css";

const About = () => {
  return (
    <>
      <section className="about-hero">
        <div className="overlay"></div>
        <div className="hero-content">
          <h1>About Haveeque</h1>
          <p>
            Where intelligent design meets modern living. Build your dream home
            with confidence and clarity.
          </p>
        </div>
      </section>

      <section className="our-story">
        <div className="story-img">
          <img src="/aihouse.png" alt="About" />
        </div>

        <div className="story-text">
          <h2>Our Story</h2>
          <p>
            Haveeque was founded with one mission-making home design simple,
            accurate, and enjoyable for everyone. Traditional planning is slow,
            confusing and full of errors. Our platform turns that into a clean
            digital experience where anyone can design their home effortlessly.
          </p>
          <p>
            Today, Haveeque empowers users through smart tools, AI suggestions,
            theme editors, 3D views, material previews, and real-world accurate
            layouts. Our goal is to bring creativity, clarity, and confidence
            into home design.
          </p>
        </div>
      </section>

      <section className="vision-mission">
        <div className="box">
          <h3>Our Vision</h3>
          <p>
            To become the world's most trusted home-design platform where
            creativity meets technology, and every person can build the home of
            their dreams.
          </p>
        </div>

        <div className="box">
          <h3>Our Mission</h3>
          <p>
            To simplify home planning through powerful tools, accurate previews,
            and intuitive features that guide users from concept to visual
            reality.
          </p>
        </div>
      </section>

      <section className="timeline">
        <h2>Our Journey</h2>
        <div className="timeline-line">
          <div className="t-card">
            <span>2023</span>
            <p>Haveeque idea was born - a new approach to home design.</p>
          </div>

          <div className="t-card">
            <span>2024</span>
            <p>Prototype launched with layout tools and interior builder.</p>
          </div>

          <div className="t-card">
            <span>2025</span>
            <p>AI suggestions, 3D previews, and theme customization added.</p>
          </div>
        </div>
      </section>

      <section className="why-haveeque">
        <div className="why-container">
          <div className="why-text">
            <h2>Design a Home That Matches Your Heart</h2>

            <p>
              When you step into Haveeque, you enter a place where every corner
              of your home can be shaped exactly how you imagine. From layout
              design to theme selection, materials to lighting - everything
              becomes customizable with intuitive tools.
            </p>

            <p>
              We also provide paint services, color guidance, material previews,
              and accurate 3D visualization. With expert support and cost
              estimation, your dream space becomes a perfect mix of comfort,
              creativity, and personal taste.
            </p>

            <div className="cta-box">
              <h3>Let's Make Your Home Feel Like Heaven</h3>
              <Link to="/contact" className="cta-btn">
                Start Your Journey
              </Link>
            </div>
          </div>

          <div className="why-image">
            <img src="/newhouse.jpg" alt="Home design preview" />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
