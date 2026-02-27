import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ExternalLink, MessageSquare, ShoppingCart, LayoutDashboard, Smartphone } from 'lucide-react';

// --- NORMAL CSS STYLES FOR WORK PAGE ---

export default function Work() {
  const navigate = useNavigate();

  // Scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);

  // Mock Project Data based on the NexWave Origin
  const projects = [
    {
      id: 1,
      title: "NexChat AI Application",
      category: "Full-Stack MVP",
      desc: "A sleek, real-time AI conversational interface built to handle complex state management and seamless web socket connections.",
      tags: ["React", "UI/UX Design", "WebSocket", "Node.js"],
      icon: <MessageSquare size={64} />,
      bgClass: "proj-1",
      delay: "delay-1"
    },
    {
      id: 2,
      title: "eCommerce Backend Engine",
      category: "Database & Architecture",
      desc: "A highly scalable, secure e-commerce backend architecture designed to handle thousands of concurrent transactions and inventory tracking.",
      tags: ["PostgreSQL", "Express", "API Design", "Security"],
      icon: <ShoppingCart size={64} />,
      bgClass: "proj-2",
      delay: "delay-2"
    },
    {
      id: 3,
      title: "SaaS Admin Dashboard",
      category: "Frontend & UI/UX",
      desc: "A data-heavy administrative panel built to visualize complex analytics into an easy-to-read, beautifully designed interface.",
      tags: ["React Vite", "Figma", "Data Vis", "Tailwind"],
      icon: <LayoutDashboard size={64} />,
      bgClass: "proj-3",
      delay: "delay-1"
    },
    {
      id: 4,
      title: "FinTech Landing Experience",
      category: "Web Presence",
      desc: "A high-converting, lightning-fast landing page optimized for lead generation, featuring custom scroll animations and robust SEO.",
      tags: ["CSS/Animations", "Frontend", "Conversion Rate"],
      icon: <Smartphone size={64} />,
      bgClass: "proj-4",
      delay: "delay-2"
    }
  ];

  return (
    <div className="work-page">

      {/* Header Section */}
      <section className="page-header container reveal">
        <h1>Proof of <span className="gradient-text">Excellence</span></h1>
        <p>From custom database architectures to pixel-perfect React frontends, see what the unified BrewLancer team is capable of building.</p>
      </section>

      {/* Portfolio Grid Area */}
      <section className="container">
        <div className="portfolio-grid">
          
          {projects.map((project) => (
            <div key={project.id} className={`project-card reveal ${project.delay}`}>
              <div className={`project-image-placeholder ${project.bgClass}`}>
                <div className="project-icon">
                  {project.icon}
                </div>
              </div>
              
              <div className="project-info">
                <span className="project-category">{project.category}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                
                <div className="project-tags">
                  {project.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>

                {/* Using a pseudo-link since it's a portfolio showcase */}
                <button 
                  className="project-link" 
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                  onClick={() => alert(`In a full build, this would link to a detailed case study for ${project.title}!`)}
                >
                  View Case Study <ExternalLink size={16} />
                </button>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section container reveal">
        <div className="cta-box">
          <h2 className="mb-4">Do you want your project listed here?</h2>
          <p className="mb-8" style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
            Stop settling for fragmented freelancer work. Let the NexWave team build your product end-to-end with the quality you see above.
          </p>
          <button className="btn btn-primary" onClick={() => navigate('/contact')}>
            Start Your Project <ArrowRight size={20} />
          </button>
        </div>
      </section>

    </div>
  );
}