import React, { useEffect } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

// --- NORMAL CSS STYLES FOR CONTACT PAGE ---


export default function Contact() {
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

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would handle the form submission here (e.g., using fetch or axios)
    alert("Thank you for reaching out! The NexLancer team will get back to you shortly to negotiate your vision.");
  };

  return (
    <div className="contact-page">

      {/* Header Section */}
      <section className="page-header container reveal">
        <h1>Let's Negotiate <span className="gradient-text">Your Vision</span></h1>
        <p>Skip the rigid price tags. Tell us about your pain points, and we will structure a custom digital solution that fits your exact needs and budget.</p>
      </section>

      {/* Main Content Area */}
      <section className="container contact-grid">
        
        {/* Left Side: Contact Information */}
        <div className="contact-info">
          <div className="info-card reveal delay-1">
            <div className="info-icon">
              <Mail size={24} />
            </div>
            <div className="info-content">
              <h3>Email Us</h3>
              <p>For custom quotes and general inquiries.</p>
              <a href="mailto:hello@nexlancer.com">hello@nexlancer.com</a>
            </div>
          </div>

          <div className="info-card reveal delay-2">
            <div className="info-icon">
              <Phone size={24} />
            </div>
            <div className="info-content">
              <h3>Call Us</h3>
              <p>Mon-Fri from 9am to 6pm (EST).</p>
              <a href="tel:+12345678900">+1 (234) 567-8900</a>
            </div>
          </div>

          <div className="info-card reveal delay-3">
            <div className="info-icon">
              <MapPin size={24} />
            </div>
            <div className="info-content">
              <h3>Headquarters</h3>
              <p>Operating globally, based in the cloud.</p>
              <span style={{ color: 'var(--text-muted)' }}>PixBrew Brand HQ</span>
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="form-container reveal delay-2">
          <h2>Request a Custom Quote</h2>
          <p>Fill out the form below. We usually respond within 24 hours to schedule a discovery call.</p>
          
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="form-control" 
                  placeholder="John Doe" 
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  className="form-control" 
                  placeholder="john@company.com" 
                  required 
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="company">Company Name (Optional)</label>
                <input 
                  type="text" 
                  id="company" 
                  className="form-control" 
                  placeholder="Your Startup LLC" 
                />
              </div>
              <div className="form-group">
                <label htmlFor="budget">Expected Budget Range</label>
                <select id="budget" className="form-control" defaultValue="">
                  <option value="" disabled>Select a range</option>
                  <option value="discuss">Let's discuss it</option>
                  <option value="1k-3k">$1,000 - $3,000 (MVP)</option>
                  <option value="3k-10k">$3,000 - $10,000 (Full Platform)</option>
                  <option value="10k+">$10,000+ (Enterprise)</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="details">Tell us about your project & pain points</label>
              <textarea 
                id="details" 
                className="form-control" 
                placeholder="We need a complete React web app, but we don't have a designer or a database architect yet..." 
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary">
              <Send size={20} /> Submit Quote Request
            </button>
          </form>
        </div>

      </section>
    </div>
  );
}