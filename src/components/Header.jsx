import { useState } from 'react'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container">
        <div className="nav-brand">
          <h2>المواطنة الرقمية</h2>
        </div>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <ul className="nav-list">
            <li><a href="#home" onClick={() => setIsMenuOpen(false)}>الرئيسية</a></li>
            <li><a href="#about" onClick={() => setIsMenuOpen(false)}>من نحن</a></li>
            <li><a href="#services" onClick={() => setIsMenuOpen(false)}>خدماتنا</a></li>
            <li><a href="#contact" onClick={() => setIsMenuOpen(false)}>تواصل معنا</a></li>
          </ul>
        </nav>

        <button 
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="فتح القائمة"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}

export default Header