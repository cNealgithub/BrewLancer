import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Users, Zap, Target, Award, ArrowRight } from 'lucide-react';

export default function About() {
  const navigate = useNavigate();

  // Intersection Observer for scroll animations (using the global .reveal class)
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
    // Note: If you want to use a specific class, just add .about-page to the 
    // page wrappers list in your App.css where .services-page, etc., are defined!
    <div className="about-page" style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '80px' }}>
      
      {/* Header Section */}
      <section className="page-header container reveal">
        <h1>The PixBrew <span className="gradient-text">Origin</span></h1>
        <p>We didn't just build an Team. We built a solution to the exact frustrations we faced as solo freelancers.</p>
      </section>

      {/* The Story Section */}
      <section className="container">
        <div className="grid-2">
          
          {/* Left: Text Story */}
          <div className="reveal">
            <h2 className="mb-4">It started on a usual day...</h2>
            <p className="mb-4" style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>
              I was working on a standard freelance project and noticed a recurring pattern: projects came to me, and my friends, with massive, unpredictable gaps in between. Some of us were great at building complex frontend logic, some were incredible UI designers, and others specialized in robust database architectures.
            </p>
            <p className="mb-4" style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>
              Meanwhile, clients were exhausted. If they wanted a complete platform built from scratch, they had to hire a designer, then find a developer, then consult an architect—managing a chaotic roster of disconnected people.
            </p>
            <p className="mb-8" style={{ fontSize: '1.15rem', color: 'var(--text-main)', fontWeight: '500' }}>
              We realized that if we combined our individual strengths into one unified team, everyone wins. We get a steady stream of collaborative work, and clients get a seamless, professional, end-to-end product.
            </p>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>
              That idea birthed <strong>PixBrew</strong>, our parent brand. And to solve that specific freelance chaos, we launched <strong>BrewLancer</strong>—our flagship agency where clients get accountability, top-tier quality, and pricing that actually makes sense.
            </p>
          </div>

          {/* Right: Visual Cards */}
          <div className="grid-2 reveal delay-2" style={{ gap: '24px', gridTemplateColumns: '1fr 1fr' }}>
            <div className="card text-center" style={{ padding: '32px 24px' }}>
              <ShieldCheck size={48} className="mb-4" style={{ color: 'var(--primary)', margin: '0 auto' }} />
              <h4>Verified Trust</h4>
              <p style={{ fontSize: '0.9rem', marginTop: '8px' }}>No random gig workers. An accountable Team.</p>
            </div>
            <div className="card text-center" style={{ padding: '32px 24px' }}>
              <Users size={48} className="mb-4" style={{ color: 'var(--secondary)', margin: '0 auto' }} />
              <h4>Unified Team</h4>
              <p style={{ fontSize: '0.9rem', marginTop: '8px' }}>Designers and developers working side-by-side.</p>
            </div>
            <div className="card text-center" style={{ padding: '32px 24px', gridColumn: 'span 2' }}>
              <Zap size={48} className="mb-4" style={{ color: 'var(--success)', margin: '0 auto' }} />
              <h4>Faster Delivery</h4>
              <p style={{ fontSize: '0.9rem', marginTop: '8px' }}>Zero communication bottlenecks. Just smooth, simultaneous building.</p>
            </div>
          </div>

        </div>
      </section>

      {/* Core Values Section */}
      <section className="container" style={{ marginTop: '40px' }}>
        <div className="text-center mb-16 reveal">
          <h2>Our Core Values</h2>
          <p style={{ color: 'var(--text-muted)' }}>The principles that drive every project at BrewLancer.</p>
        </div>

        <div className="grid-3">
          <div className="card reveal delay-1">
            <div className="icon-box"><Target size={28} /></div>
            <h3>Value-Based Pricing</h3>
            <p>We reject rigid pricing tiers. We evaluate the exact complexity of your needs and negotiate a fair, transparent budget that guarantees high quality without arbitrary markups.</p>
          </div>
          <div className="card reveal delay-2">
            <div className="icon-box"><Award size={28} /></div>
            <h3>Uncompromising Quality</h3>
            <p>From the first Figma wireframe to the final deployed database, we treat every client's project as if it were a flagship PixBrew product. Good enough is never enough.</p>
          </div>
          <div className="card reveal delay-3">
            <div className="icon-box"><Users size={28} /></div>
            <h3>Radical Transparency</h3>
            <p>No ghosting, no hidden fees, and no confusing technical jargon. We keep you informed at every single phase of our development workflow.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section container reveal">
        <div className="cta-box">
          <h2 className="mb-4">Ready to partner with a real team?</h2>
          <p className="mb-8" style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
            Ditch the freelance marketplace roulette. Tell us what you want to build, and let's make it a reality.
          </p>
          <button className="btn btn-primary" onClick={() => navigate('/contact')}>
            Start Your Project <ArrowRight size={20} />
          </button>
        </div>
      </section>

    </div>
  );
}