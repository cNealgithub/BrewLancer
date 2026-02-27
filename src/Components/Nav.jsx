import React from 'react';
import { Link, useLocation } from 'react-router-dom';

// --- NORMAL CSS STYLES FOR NAV ---
// You can move these to your global index.css if you prefer to consolidate styles.


export default function Nav() {
  const location = useLocation(); // Hook to get current route path

  return (
    <>
      <header>
        <div className="nav-content">
          <Link to="/" className="logo">
            BrewLancer <span>by PixBrew</span>
          </Link>
          <nav className="nav-links">
            <Link 
              to="/" 
              className={location.pathname === '/' ? 'active' : ''}
            >
              Home
            </Link>
             <Link 
              to="/about" 
              className={location.pathname === '/about' ? 'active' : ''}
            >
              About
            </Link>
             <Link 
              to="/services" 
              className={location.pathname === '/services' ? 'active' : ''}
            >
              Services
            </Link>
            <Link 
              to="/process" 
              className={location.pathname === '/process' ? 'active' : ''}
            >
              Price & Custom Quote
            </Link>
            <Link 
              to="/contact" 
              className={location.pathname === '/contact' ? 'active' : ''}
            >
              Contact
            </Link>
            <Link 
              to="/our-work" 
              className={location.pathname === '/our-work' ? 'active' : ''}
            >
              Our Work
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}