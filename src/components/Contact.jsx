import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("شكرًا لتواصلك معنا! سنرد عليك قريبًا.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <h2>تواصل معنا</h2>
          <p className="section-subtitle">
            نحن هنا للإجابة على استفساراتك ومساعدتك
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h3>معلومات التواصل</h3>
            <div className="contact-item">
              <span className="contact-icon">📧</span>
              <div>
                <h4>البريد الإلكتروني</h4>
                <p>info@digitalcitizenship.com</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📱</span>
              <div>
                <h4>الهاتف</h4>
                <p>+20 111 288 4155</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <div>
                <h4>العنوان</h4>
                <p>القاهرة مصر </p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">الاسم</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">البريد الإلكتروني</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">الرسالة</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary">
              إرسال الرسالة
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
