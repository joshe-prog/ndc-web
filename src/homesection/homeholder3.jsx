import React, { useEffect, useRef } from "react";
import lagos from "../images/lagos.jpg"
import  ogun from "../images/ogunstate.jpg"
import uk from "../images/uk.view.jpg"
import ibadan from "../images/ibandan.view.jpg"
// Put your images in public/images/ with these names (or change the paths)
const places = [
  { name: "Ogun", info: "05 campuses", image: ogun, link: "#" },
  { name: "Ibadan", info: "01 campuses", image: ibadan  , link: "#" },
  { name: "Lagos", info: "01 campuses", image: lagos, link: "#" },
  { name: "United Kingdom", info: "01 campuses", image: uk, link: "#" },
  { name: "Watch online", info: "On any device", image: lagos, link: "#" },
];

// Tilt the card towards the mouse
const handleTilt = (e) => {
  if (e.pointerType !== "mouse") return;
  const card = e.currentTarget;
  const box = card.parentElement.getBoundingClientRect(); // the wrapper never moves
  const x = (e.clientX - box.left) / box.width - 0.5;
  const y = (e.clientY - box.top) / box.height - 0.5;
  card.style.setProperty("--rx", `${-y * 14}deg`);
  card.style.setProperty("--ry", `${x * 14}deg`);
};

const resetTilt = (e) => {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
};

export default function HomeHolder3() {
  const sectionRef = useRef(null);

  // Show each ".reveal" item when it scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    sectionRef.current.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hh3" ref={sectionRef}>
      <div className="hh3-intro">
        <span className="hh3-pill reveal">🌍 Over 50 campuses globally</span>
        <h2 className="hh3-title reveal">
          We enlist, disciple and redeploy a people
          <span>in Christ, for Christ, with joy.</span>
        </h2>
        <p className="hh3-text reveal">Join us at a new dimension  near you</p>
        <div className="reveal">
          <a href="#hh3-visit" className="hh3-button">See all campuses</a>
        </div>
      </div>

      <div className="hh3-visit" id="hh3-visit">
        <h3 className="hh3-heading reveal">Visit NDC</h3>
        <div className="hh3-row">
          {places.map((place, index) => (
            <div
              className="hh3-wrap reveal"
              key={place.name}
              style={{ transitionDelay: `${index * 0.12}s` }}
            >
              <a
                href={place.link}
                className="hh3-card"
                onPointerMove={handleTilt}
                onPointerLeave={resetTilt}
              >
                <img src={place.image} alt="" />
                <span className="hh3-arrow" aria-hidden="true">↗</span>
                <span className="hh3-info">
                  <strong>{place.name}</strong>
                  <small>{place.info}</small>
                </span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}