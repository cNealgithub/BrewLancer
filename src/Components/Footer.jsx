import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Linkedin, Github, Mail, ArrowRight } from 'lucide-react';

// --- NORMAL CSS STYLES FOR FOOTER ---

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-glow"></div>
      
      <div className="container">
        <div className="footer-grid">
          
          {/* Brand & Intro */}
          <div className="footer-brand">
            <Link to="/" className="logo">
              BrewLancer <span>by PixBrew</span>
            </Link>
            <p>
              We are a unified digital team providing end-to-end design, development, and database architectures. Stop hiring fragmented freelancers. Start building with a team.
            </p>
            <div className="social-links">
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter"><Twitter size={18} /></a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links">
              <li><Link to="/about">Our Origin Story</Link></li>
              <li><Link to="/services">Core Capabilities</Link></li>
              <li><Link to="/work">Portfolio & Work</Link></li>
              <li><Link to="/process">Pricing & Process</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="footer-heading">Expertise</h4>
            <ul className="footer-links">
              <li><Link to="/services">UI/UX Design</Link></li>
              <li><Link to="/services">Frontend React</Link></li>
              <li><Link to="/services">Database Planning</Link></li>
              <li><Link to="/services">Backend APIs</Link></li>
            </ul>
          </div>

          {/* CTA / Contact */}
          <div className="footer-cta">
            <h4 className="footer-heading">Ready to Negotiate?</h4>
            <p>Tell us about your pain points and let's craft a custom budget that actually makes sense.</p>
            <Link to="/contact" className="footer-contact-link">
              <Mail size={18} /> Get a Custom Quote
            </Link>
          </div>

        </div>

        {/* Bottom Copyright Section */}
        <div className="footer-bottom">
          <div>
            &copy; {currentYear} BrewLancer. A proud product of the <span className="nexwave-badge">PixBrew</span> brand. All rights reserved.
          </div>
          <div className="footer-bottom-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}