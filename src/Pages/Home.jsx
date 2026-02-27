import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Code, PenTool, Database, MessageSquare, ArrowRight } from 'lucide-react';

// --- NORMAL CSS STYLES ---


// --- INDEPENDENT COMPONENTS ---

const HeroSection = ({ navigate }) => (
  <section className="hero">
    <div className="hero-glow"></div>
    <div className="container hero-content">
      <h1 className="reveal">
        Stop piecing together freelancers. <br />
        <span className="gradient-text">Get a unified expert team.</span>
      </h1>
      <p className="reveal delay-1">
        We handle the database, the design, and the code. BrewLancer provides end-to-end digital solutions so you don't have to manage a chaotic roster of individual contractors.
      </p>
      <div className="hero-buttons reveal delay-2">
        <button className="btn btn-primary" onClick={() => navigate('/contact')}>
          Discuss Your Project <ArrowRight size={20} />
        </button>
        <button className="btn btn-outline" onClick={() => navigate('/about')}>
          Our Origin Story
        </button>
      </div>
    </div>
  </section>
);

const ServicesSection = () => (
  <section className="container">
    <div className="text-center mb-8 reveal">
      <h2>Our Core Capabilities</h2>
      <p style={{ color: 'var(--text-muted)' }}>Everything you need, under one roof.</p>
    </div>
    <div className="grid-3">
      <div className="card reveal delay-1">
        <div className="icon-box"><PenTool size={28} /></div>
        <h3>UI/UX Design</h3>
        <p>We don't just make it look good; we design intuitive user experiences that convert visitors into loyal customers.</p>
      </div>
      <div className="card reveal delay-2">
        <div className="icon-box"><Database size={28} /></div>
        <h3>Database & Architecture</h3>
        <p>Solid foundations. We plan secure, scalable database architectures before a single line of frontend code is written.</p>
      </div>
      <div className="card reveal delay-3">
        <div className="icon-box"><Code size={28} /></div>
        <h3>Full-Stack Development</h3>
        <p>From complex React/Vite frontends to robust custom backends, our code is clean, fast, and maintainable.</p>
      </div>
    </div>
  </section>
);

const EdgeSection = ({ navigate }) => (
  <section className="edge-section">
    <div className="container">
      {/* Changed to mb-16 to increase the margin bottom drastically */}
      <div className="text-center mb-16 reveal">
        <h2>Why BrewLancer is Different</h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
          We noticed a massive gap in the freelance market. Here is how we fix the pain points you usually face on gig platforms.
        </p>
      </div>

      <div className="grid-2">
        {/* The Old Way */}
        <div className="card reveal delay-1" style={{ opacity: 0.7 }}>
          <span className="vs-badge">The Standard Gig Platform</span>
          <h3 style={{ textDecoration: 'line-through', color: 'var(--text-muted)' }}>Rigid Fixed Prices</h3>
          <p className="mb-4">"Pay $1,500 for a Premium Card, even if your project only requires $800 worth of actual work."</p>
          
          <h3 style={{ textDecoration: 'line-through', color: 'var(--text-muted)', marginTop: '24px' }}>Questionable Reliability</h3>
          <p>Is the freelancer a pro? A bot? Will they vanish halfway through? You never really know.</p>
        </div>

        {/* The NexLancer Way */}
        <div className="card edge-card reveal delay-2" style={{ border: '1px solid var(--primary)' }}>
          <div>
            <span className="pro-badge">The NexLancer Approach</span>
            <h3>Custom Discovery & Quotes</h3>
            <p>We don't force you into a pre-made pricing box. We discuss your exact needs first, then provide a fair, transparent budget range.</p>
            <div className="price-range">Flexible & Tailored</div>
            
            <h3 style={{ marginTop: '24px' }}>A Professional Team</h3>
            <p>We are a unified team under the PixBrew brand. You aren't hiring a random profile; you are partnering with an accountable team.</p>
          </div>
          <button className="btn btn-primary" style={{ width: '100%', marginTop: '32px' }} onClick={() => navigate('/contact')}>
            <MessageSquare size={20} /> Let's Negotiate Your Vision
          </button>
        </div>
      </div>
    </div>
  </section>
);

// --- MAIN HOME COMPONENT EXPORT ---

export default function Home() {
  const navigate = useNavigate();

  // Intersection Observer for scroll animations (The fantastic UI feel)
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

  return (
    <div className="home-container">
      
      <HeroSection navigate={navigate} />
      <ServicesSection />
      <EdgeSection navigate={navigate} />
      
    </div>
  );
}