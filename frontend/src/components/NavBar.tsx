import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';

const NavBar = () => {
  const { user, logout } = useAuthStore();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const handleLogout = async () => {
    await logout();
  };

  const identityLabel = user?.email || user?.name || '';
  const avatarLetter = identityLabel ? identityLabel.charAt(0).toUpperCase() : '';

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <header className="nav-redesigned">
        <div className="nav-redesigned-container">
          {user ? (
            <>
              {/* Left Section - Navigation */}
              <nav className="nav-redesigned-left">
                <Link 
                  to="/dashboard" 
                  className={`nav-redesigned-nav-link ${isActive('/dashboard') ? 'active' : ''}`}
                >
                  <span className="nav-redesigned-icon">🏐</span>
                  <span>Dashboard</span>
                </Link>
              </nav>

              {/* Center Section - Logo */}
              <div className="nav-redesigned-center">
                <Link to="/" className="nav-redesigned-logo">
                  <span className="nav-redesigned-logo-main">Clarisse</span>
                  <span className="nav-redesigned-logo-sub">SPORTS</span>
                </Link>
              </div>

              {/* Right Section - User & Logout */}
              <div className="nav-redesigned-right">
                <div className="nav-redesigned-user-section">
                  <div className="nav-redesigned-avatar">
                    {avatarLetter}
                  </div>
                  <div className="nav-redesigned-user-details">
                    <div className="nav-redesigned-user-name">{user.name || 'User'}</div>
                    <div className="nav-redesigned-user-email">{user.email}</div>
                  </div>
                </div>
                <button 
                  className="nav-redesigned-signout" 
                  onClick={handleLogout}
                >
                  Sign Out
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Left Section - Empty for centering */}
              <div className="nav-redesigned-left-empty"></div>

              {/* Center Logo for non-authenticated */}
              <div className="nav-redesigned-center">
                <Link to="/" className="nav-redesigned-logo">
                  <span className="nav-redesigned-logo-main">Clarisse</span>
                  <span className="nav-redesigned-logo-sub">SPORTS</span>
                </Link>
              </div>

              {/* Right Section - Auth Links */}
              <div className="nav-redesigned-right">
                <Link 
                  to="/login" 
                  className={`nav-redesigned-auth-link ${isActive('/login') ? 'active' : ''}`}
                >
                  Sign In
                </Link>
                <Link 
                  to="/register" 
                  className="nav-redesigned-cta-btn"
                >
                  Get Started
                </Link>
              </div>
            </>
          )}
          
          <button 
            className="nav-redesigned-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={mobileMenuOpen ? 'open' : ''}></span>
            <span className={mobileMenuOpen ? 'open' : ''}></span>
            <span className={mobileMenuOpen ? 'open' : ''}></span>
          </button>
        </div>
      </header>
      
      {mobileMenuOpen && (
        <div className="nav-redesigned-mobile-menu">
          {user ? (
            <>
              <Link 
                to="/dashboard" 
                className={`nav-redesigned-mobile-link ${isActive('/dashboard') ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>🏐</span> Dashboard
              </Link>
              <div className="nav-redesigned-mobile-user">
                <div className="nav-redesigned-avatar">{avatarLetter}</div>
                <div>
                  <div className="nav-redesigned-user-name">{user.name || 'User'}</div>
                  <div className="nav-redesigned-user-email">{user.email}</div>
                </div>
              </div>
              <button 
                className="nav-redesigned-mobile-signout" 
                onClick={() => {
                  handleLogout();
                  setMobileMenuOpen(false);
                }}
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link 
                to="/login" 
                className={`nav-redesigned-mobile-link ${isActive('/login') ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign In
              </Link>
              <Link 
                to="/register" 
                className="nav-redesigned-mobile-cta"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default NavBar;
