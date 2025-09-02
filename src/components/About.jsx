function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <h2>المفهوم المهني للمواطنة الرقمية</h2>
          <p className="section-subtitle">
            تعريف شامل للمواطنة الرقمية وأهميتها في عصرنا الحالي
          </p>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <div className="definition-card">
              <h3>ما هي المواطنة الرقمية؟</h3>
              <p>
                المواطنة الرقمية ليست مجرد مجموعة من القواعد السلوكية، بل هي نظام
                أخلاقي ومهني متكامل يحدد كيفية تفاعل الأفراد مع التكنولوجيا،
                وينظم علاقتهم بالآخرين عبر المنصات الرقمية.
              </p>
            </div>
            
            <div className="concept-card">
              <h4>المفهوم الأساسي</h4>
              <p>
                وقد عرفها "Ribble" بأنها القدرة على استخدام التكنولوجيا بطريقة آمنة، أخلاقية، وواعية.
              </p>
            </div>

            <div className="educational-context">
              <h4>في السياق التربوي</h4>
              <p>
                تعني المواطنة الرقمية لأخصائي مصادر التعلم مجموعة من المهارات والسلوكيات المهنية 
                التي تمكن الأخصائي من إدارة المصادر الرقمية، دعم الممارسات الآمنة، والتفاعل التربوي الرقمي 
                مع المجتمع المدرسي وفق معايير قانونية وأخلاقية.
              </p>
            </div>
          </div>
          
          <div className="about-image">
            <img src="/IMG-20250902-WA0002.jpg" alt="استراتيجية العرض" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default About