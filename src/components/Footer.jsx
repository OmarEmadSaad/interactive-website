function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>المواطنة الرقمية</h3>
            <p>
              نسعى لنشر الوعي بأهمية المواطنة الرقمية وتعزيز الاستخدام الآمن والأخلاقي للتكنولوجيا.
            </p>
          </div>
          
          <div className="footer-section">
            <h4>روابط مهمة</h4>
            <ul>
              <li><a href="#home">الرئيسية</a></li>
              <li><a href="#about">من نحن</a></li>
              <li><a href="#services">خدماتنا</a></li>
              <li><a href="#contact">تواصل معنا</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>تابعنا</h4>
            <div className="social-links">
              <a href="#" aria-label="تويتر">🐦</a>
              <a href="#" aria-label="فيسبوك">📘</a>
              <a href="#" aria-label="لينكد إن">💼</a>
              <a href="#" aria-label="يوتيوب">📺</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 المواطنة الرقمية. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer