function Services() {
  const services = [
    {
      icon: "🛡️",
      title: "الأمان الرقمي",
      description: "تعلم كيفية حماية نفسك وبياناتك على الإنترنت"
    },
    {
      icon: "🤝",
      title: "التفاعل الأخلاقي",
      description: "مبادئ التواصل المحترم والبناء في البيئة الرقمية"
    },
    {
      icon: "⚖️",
      title: "الحقوق والواجبات",
      description: "فهم الحقوق والمسؤوليات في العالم الرقمي"
    },
    {
      icon: "🎓",
      title: "التعلم الرقمي",
      description: "استخدام التكنولوجيا لتعزيز التعلم والتطوير"
    },
    {
      icon: "🌐",
      title: "الوصول العادل",
      description: "ضمان الوصول المتكافئ للموارد الرقمية"
    },
    {
      icon: "💼",
      title: "الاحترافية الرقمية",
      description: "تطوير المهارات المهنية في البيئة الرقمية"
    }
  ]

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <h2>مجالات المواطنة الرقمية</h2>
          <p className="section-subtitle">
            المهارات الأساسية للمواطن الرقمي المسؤول
          </p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services