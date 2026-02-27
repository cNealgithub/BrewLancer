import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Code, PenTool, Database, Globe, Server, Rocket, ArrowRight, CheckCircle2 } from 'lucide-react';

// --- NORMAL CSS STYLES FOR SERVICES PAGE ---


export default function Services() {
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

  return (
    <div className="services-page">

      {/* Header Section */}
      <section className="page-header container reveal">
        <h1>Everything you need, <span className="gradient-text">built right.</span></h1>
        <p>From pixel-perfect interfaces to highly scalable cloud architectures, BrewLancer provides the end-to-end expertise required to turn your vision into a market-ready product.</p>
      </section>

      {/* Detailed Services Grid */}
      <section className="container">
        <div className="services-grid">
          
          {/* Service 1 */}
          <div className="service-card reveal delay-1">
            <div className="icon-box-large"><PenTool size={32} /></div>
            <h3>UI/UX & Product Design</h3>
            <p>We craft intuitive, engaging, and high-converting user experiences tailored to your target audience.</p>
            <ul className="feature-list">
              <li><CheckCircle2 size={16} /> Wireframing & Prototyping</li>
              <li><CheckCircle2 size={16} /> User Flow Optimization</li>
              <li><CheckCircle2 size={16} /> High-Fidelity Mockups (Figma)</li>
            </ul>
          </div>

          {/* Service 2 */}
          <div className="service-card reveal delay-2">
            <div className="icon-box-large"><Globe size={32} /></div>
            <h3>Frontend Development</h3>
            <p>Lightning-fast, responsive web applications built with modern frameworks that your users will love.</p>
            <ul className="feature-list">
              <li><CheckCircle2 size={16} /> React & Vite Applications</li>
              <li><CheckCircle2 size={16} /> Complex State Management</li>
              <li><CheckCircle2 size={16} /> Pixel-Perfect CSS & Animations</li>
            </ul>
          </div>

          {/* Service 3 */}
          <div className="service-card reveal delay-3">
            <div className="icon-box-large"><Database size={32} /></div>
            <h3>Database Architecture</h3>
            <p>Scalable, secure, and optimized data structures designed to grow seamlessly with your business.</p>
            <ul className="feature-list">
              <li><CheckCircle2 size={16} /> Relational DBs (PostgreSQL, MySQL)</li>
              <li><CheckCircle2 size={16} /> NoSQL Solutions (MongoDB, Firebase)</li>
              <li><CheckCircle2 size={16} /> Schema Design & Optimization</li>
            </ul>
          </div>

          {/* Service 4 */}
          <div className="service-card reveal delay-1">
            <div className="icon-box-large"><Code size={32} /></div>
            <h3>Backend & API Development</h3>
            <p>Robust server-side logic and custom APIs that securely power your application's core features.</p>
            <ul className="feature-list">
              <li><CheckCircle2 size={16} /> RESTful & GraphQL APIs</li>
              <li><CheckCircle2 size={16} /> Authentication & Security</li>
              <li><CheckCircle2 size={16} /> Third-Party Integrations</li>
            </ul>
          </div>

          {/* Service 5 */}
          <div className="service-card reveal delay-2">
            <div className="icon-box-large"><Server size={32} /></div>
            <h3>DevOps & Deployment</h3>
            <p>We don't just build it; we ensure it's securely deployed and consistently running at peak performance.</p>
            <ul className="feature-list">
              <li><CheckCircle2 size={16} /> CI/CD Pipelines</li>
              <li><CheckCircle2 size={16} /> Cloud Hosting (AWS, Vercel)</li>
              <li><CheckCircle2 size={16} /> Performance Monitoring</li>
            </ul>
          </div>

          {/* Service 6 */}
          <div className="service-card reveal delay-3">
            <div className="icon-box-large"><Rocket size={32} /></div>
            <h3>Post-Launch Maintenance</h3>
            <p>Continuous support, bug fixes, and feature updates to keep your product ahead of the competition.</p>
            <ul className="feature-list">
              <li><CheckCircle2 size={16} /> Codebase Refactoring</li>
              <li><CheckCircle2 size={16} /> Security Audits & Updates</li>
              <li><CheckCircle2 size={16} /> Dedicated Agency Support</li>
            </ul>
          </div>

        </div>
      </section>

      {/* The Process Section */}
      <section className="process-section">
        <div className="container">
          <div className="text-center mb-16 reveal">
            <h2>The BrewLancer Workflow</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
              We've replaced the chaos of typical freelancing with a structured, agency-grade process. You will always know exactly where your project stands.
            </p>
          </div>

          <div className="process-grid">
            <div className="process-step reveal delay-1">
              <span className="step-number">01</span>
              <h4>Discovery</h4>
              <p>We discuss your goals, pain points, and budget to align our team with your exact vision.</p>
            </div>
            <div className="process-step reveal delay-2">
              <span className="step-number">02</span>
              <h4>Design & Plan</h4>
              <p>We architect the database and design the UI/UX, getting your approval before coding begins.</p>
            </div>
            <div className="process-step reveal delay-3">
              <span className="step-number">03</span>
              <h4>Development</h4>
              <p>Our unified team builds the frontend and backend simultaneously, ensuring perfect integration.</p>
            </div>
            <div className="process-step reveal delay-4">
              <span className="step-number">04</span>
              <h4>Delivery</h4>
              <p>Rigorous testing, followed by deployment. We hand over a polished, production-ready product.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section container reveal">
        <div className="cta-box">
          <h2 className="mb-4">Ready to build something amazing?</h2>
          <p className="mb-8" style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
            Stop guessing with freelancer rates. Tell us what you need, and let's structure a custom quote that fits your exact requirements.
          </p>
          <button className="btn btn-primary" onClick={() => navigate('/contact')}>
            Get a Custom Quote <ArrowRight size={20} />
          </button>
        </div>
      </section>

    </div>
  );
}