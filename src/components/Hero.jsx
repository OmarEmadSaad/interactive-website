function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            المواطنة الرقمية
            <span className="highlight">للجميع</span>
          </h1>
          <p className="hero-description">
            في زمن أصبحت فيه التقنية جزءًا لا يتجزأ من حياتنا اليومية، لم يعد
            استخدام الإنترنت مهارة إضافية... بل أصبح مسؤولية رقمية.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">ابدأ التعلم</button>
            <button className="btn btn-secondary">اعرف المزيد</button>
          </div>
        </div>
        <div className="hero-image">
          <img src="/IMG-20250902-WA0003.jpg" alt="المواطنة الرقمية" />
        </div>
      </div>
    </section>
  )
}

export default Hero