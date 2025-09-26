import React, { useState, useEffect, useRef } from "react";
import "./Portfolio.css";
import ecommerceImg from "../assets/ecommerce.png";
import weatherImg from "../assets/weather.png";
import portfolioImg from "../assets/portfolio.png";
import uiDesignImg from "../assets/ui-design.png";
import taskManagerImg from "../assets/task-manager.png";


export default function Portfolio() {
  const sectionRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState("All");

  // ✅ Projects with working placeholder images
 const projects = [
  {
    id: 1,
    title: "E-Commerce Website",
    desc: "A responsive online shop built with React & Django.",
    img: ecommerceImg,
    category: "Web",
    color: "#3b82f6", // Blue
  },
  {
    id: 2,
    title: "Weather App",
    desc: "Mobile-first app showing real-time weather forecasts.",
    img: weatherImg,
    category: "Mobile",
    color: "#10b981", // Green
  },
  {
    id: 3,
    title: "Portfolio Site",
    desc: "A personal portfolio with animations and contact form.",
    img: portfolioImg,
    category: "Web",
    color: "#facc15", // Yellow
  },
  {
    id: 4,
    title: "UI Design Concept",
    desc: "Modern dashboard UI design in Figma.",
    img: uiDesignImg,
    category: "Design",
    color: "#f472b6", // Pink
  },
  {
    id: 5,
    title: "Task Manager",
    desc: "Cross-platform mobile task management app.",
    img: taskManagerImg,
    category: "Mobile",
    color: "#f97316", // Orange
  },
];


  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  // IntersectionObserver for fade-in animation
  useEffect(() => {
    const container = sectionRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = container.querySelectorAll(".portfolio-item");
            items.forEach((item, i) => {
              item.style.animationDelay = `${i * 0.2}s`;
              item.classList.add("fade-in");
            });
            obs.unobserve(container);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [activeFilter]);

  return (
    <section className="portfolio-section" ref={sectionRef}>
      <div className="container">
        <h2 className="text-center text-white mb-4">🌟 My Portfolio 🌟</h2>

        {/* Filter Tabs */}
        <div className="d-flex justify-content-center mb-5 flex-wrap gap-2">
          {["All", "Web", "Mobile", "Design"].map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${
                activeFilter === cat ? "active" : ""
              }`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="row">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((p) => (
              <div key={p.id} className="col-md-4 col-12 mb-4 portfolio-item">
                <div className="card shadow-lg h-100 border-0">
                  <div className="card-img-wrapper">
                    <img
                      src={p.img}
                      alt={p.title}
                      className="card-img-top"
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/600x400?text=No+Image";
                      }}
                    />
                  </div>
                  <div className="card-body text-center d-flex flex-column">
                    <h4 className="card-title">{p.title}</h4>
                    <p className="card-text flex-grow-1">{p.desc}</p>
                    <a
                      href="#"
                      className="btn btn-primary btn-sm mt-auto fw-bold"
                    >
                      View Project
                    </a>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-white">No projects found.</p>
          )}
        </div>
      </div>
    </section>
  );
}
