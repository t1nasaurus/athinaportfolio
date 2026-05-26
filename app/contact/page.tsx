import '@fortawesome/fontawesome-free/css/all.min.css';

export default function ContactPage() {
  return (
    <section className="contact-section">
      {/* Section Title */}
      <h2 className="section-title">Contact Me</h2>

      {/* Inline contact info above form */}
      <div className="contact-inline">
        <p><i className="fa-solid fa-phone"></i> <a href="tel:09511114812">09511114812</a></p>
        <span className="divider">|</span>
        <p><i className="fa-solid fa-envelope"></i> <a href="mailto:athina091203@gmail.com">athina091203@gmail.com</a></p>
      </div>

      {/* Contact Form Box */}
      <div className="contact-form">
        <h3 className="contact-subtitle">Send a Message</h3>
        <form>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows={5} required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}
