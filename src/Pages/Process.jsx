import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowRight, 
  MessageSquare, 
  Search, 
  Figma, 
  Code2, 
  Rocket, 
  Handshake, 
  ShieldCheck, 
  Calculator 
} from 'lucide-react';

// --- NORMAL CSS STYLES FOR PROCESS & PRICING ---

export default function Process() {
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
    <div className="process-page">

      {/* Header Section */}
      <section className="page-header container reveal">
        <h1>Transparent Pricing.<br /><span className="gradient-text">Proven Process.</span></h1>
        <p>We don't do rigid gig cards or chaotic delivery timelines. Discover how the BrewLancer team takes your project from a raw idea to a launched product.</p>
      </section>

      {/* Timeline Process Section */}
      <section className="container">
        <div className="text-center mb-16 reveal">
          <h2>How We Build</h2>
          <p style={{ color: 'var(--text-muted)' }}>An agency-grade workflow, unified under one roof.</p>
        </div>

        <div className="timeline-container">
          
          <div className="timeline-step reveal delay-1">
            <div className="timeline-icon"><Search size={24} /></div>
            <div className="timeline-content">
              <h3><span className="step-badge">Phase 1</span> Discovery & Strategy</h3>
              <p>We start with a deep-dive consultation. We don't just ask what you want us to build; we ask what business problem you are trying to solve. From there, we negotiate the scope and finalize a custom budget.</p>
            </div>
          </div>

          <div className="timeline-step reveal delay-2">
            <div className="timeline-icon"><Figma size={24} /></div>
            <div className="timeline-content">
              <h3><span className="step-badge">Phase 2</span> Architecture & UI/UX</h3>
              <p>Before writing code, our designers map out the user flow and create high-fidelity prototypes. Simultaneously, we architect the database schema to ensure your application can scale securely.</p>
            </div>
          </div>

          <div className="timeline-step reveal delay-3">
            <div className="timeline-icon"><Code2 size={24} /></div>
            <div className="timeline-content">
              <h3><span className="step-badge">Phase 3</span> Full-Stack Development</h3>
              <p>Our developers bring the prototypes to life using React/Vite for the frontend and robust backend technologies. Because we are a unified team, frontend and backend integration is seamless and fast.</p>
            </div>
          </div>

          <div className="timeline-step reveal delay-1">
            <div className="timeline-icon"><Rocket size={24} /></div>
            <div className="timeline-content">
              <h3><span className="step-badge">Phase 4</span> QA & Launch</h3>
              <p>We conduct rigorous testing across devices and deploy the application to your preferred cloud hosting (AWS, Vercel, etc.). You receive the keys to a polished, production-ready product.</p>
            </div>
          </div>

        </div>
      </section>

      {/* Pricing Philosophy Section */}
      <section className="philosophy-section">
        <div className="container philosophy-grid">
          <div className="philosophy-text reveal">
            <h2>Why we hate "Fixed Price" gig cards.</h2>
            <p>On standard freelance platforms, you are forced to buy a "Premium Package" that might include features you don't need, or lack the custom logic you actually require.</p>
            <p>At BrewLancer, we believe in <strong>Value-Based Negotiation</strong>. Your project is unique, and your pricing should reflect exactly what you need—nothing more, nothing less.</p>
            
            <button className="btn btn-primary" style={{ width: 'auto', marginTop: '16px' }} onClick={() => navigate('/contact')}>
              <Handshake size={20} /> Let's Negotiate
            </button>
          </div>
          
          <div className="philosophy-features reveal delay-2">
            <div className="phil-feature">
              <Calculator size={24} />
              <div>
                <h4>Tailored Quotes</h4>
                <p>We calculate costs based on the complexity of your specific logic, design, and database needs.</p>
              </div>
            </div>
            <div className="phil-feature">
              <ShieldCheck size={24} />
              <div>
                <h4>No Hidden Upsells</h4>
                <p>Once we negotiate and agree on the project scope, the price is locked in. No surprise fees.</p>
              </div>
            </div>
            <div className="phil-feature">
              <MessageSquare size={24} />
              <div>
                <h4>Direct Communication</h4>
                <p>Discuss the budget directly with the team building your product, not an automated system.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Baselines Section */}
      <section className="container">
        <div className="text-center mb-16 reveal">
          <h2>Flexible Pricing Baselines</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
            While we provide custom quotes, we know it helps to have an idea of starting costs. Here are our baseline ranges to help you gauge your budget.
          </p>
        </div>

        <div className="pricing-grid">
          
          {/* Tier 1 */}
          <div className="pricing-card reveal delay-1">
            <h3 className="tier-name">Web Presence</h3>
            <div className="tier-price">Est. $800+ <span>/ project</span></div>
            <p className="tier-desc">Perfect for landing pages, portfolios, or standard business websites needing a high-end look.</p>
            <ul className="tier-features">
              <li>Custom UI/UX Design</li>
              <li>Responsive React/Vite Frontend</li>
              <li>Basic Contact Forms & Routing</li>
              <li>SEO Optimization Basics</li>
            </ul>
            <button className="btn btn-outline" onClick={() => navigate('/contact')}>Discuss This Tier</button>
          </div>

          {/* Tier 2 (Popular) */}
          <div className="pricing-card popular reveal delay-2">
            <div className="popular-badge">Most Flexible</div>
            <h3 className="tier-name">Full-Stack MVP</h3>
            <div className="tier-price">Est. $2,500+ <span>/ project</span></div>
            <p className="tier-desc">Ideal for startups and businesses needing custom user logic, databases, and authentication.</p>
            <ul className="tier-features">
              <li>Everything in Web Presence</li>
              <li>Custom Database Architecture</li>
              <li>User Auth & Dashboards</li>
              <li>API Integrations (Stripe, etc.)</li>
              <li>Admin Control Panel</li>
            </ul>
            <button className="btn btn-primary" onClick={() => navigate('/contact')}>Discuss This Tier</button>
          </div>

          {/* Tier 3 */}
          <div className="pricing-card reveal delay-3">
            <h3 className="tier-name">Enterprise System</h3>
            <div className="tier-price">Custom <span>Scope</span></div>
            <p className="tier-desc">For complex, large-scale applications requiring massive scalability and advanced DevOps.</p>
            <ul className="tier-features">
              <li>Advanced Microservices</li>
              <li>Complex State Management</li>
              <li>Custom AI/ML Integrations</li>
              <li>Dedicated Cloud Architecture</li>
              <li>Ongoing Maintenance SLA</li>
            </ul>
            <button className="btn btn-outline" onClick={() => navigate('/contact')}>Request Custom Quote</button>
          </div>

        </div>
      </section>

    </div>
  );
}