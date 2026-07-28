import "../styles/Contact.css";
import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { Helmet } from "react-helmet-async";

function Contact() {


  const form = useRef();

const sendEmail = (e) => {
  e.preventDefault();

  emailjs
    .sendForm(
      "service_p7rw8j6",
      "template_r4r4qqs",
      form.current,
      "UB5C7zuVETtHTSFVe"
    )
    .then(() => {
      alert("Inquiry sent successfully!");
      e.target.reset();
    })
    .catch((error) => {
      console.log(error);
      alert("Failed to send inquiry.");
    });
};
  return (
    <>
    <Helmet>
 <title>Contact Abdul Hamid Timber Mart | Building Material Supplier in Kalyan</title>

<meta
  name="description"
  content="Contact Abdul Hamid Timber Mart, a trusted building material supplier in Kalyan. Get quotations for shuttering plywood, centring materials, silver wood, bamboo, GI sheets and timber for your construction projects."
/>

<link
  rel="canonical"
  href="https://abdulhamidtimbermart.in/contact"
/>
</Helmet>
    <div className="contactpg-page">

      {/* HERO */}

      <section className="contactpg-hero">

        <span>GET IN TOUCH</span>

     <h1>
  Contact Us for Shuttering Plywood, Timber & Building Materials
</h1>

        <p>
        Whether you're building your dream home, developing a commercial property, renovating an existing space, or managing a large-scale construction project, we're here to support you every step of the way. We supply a wide range of high-quality construction materials that meet industry standards for strength, durability, and reliability. Our products are carefully sourced to ensure consistent quality and long-lasting performance. With a commitment to timely delivery and competitive pricing, we help keep your projects on schedule and within budget. Our experienced team is always ready to assist you in selecting the right materials for your specific requirements. Whether your project is big or small, we strive to provide dependable products and exceptional customer service. Build with confidence knowing you have a trusted partner for all your construction material needs.

        </p>

      </section>

      {/* CONTACT SECTION */}

      <section className="contactpg-section">

        <div className="contactpg-left">

          <div className="contactpg-card">

            <h3>📍 Address</h3>

            <p>
              Suchak Naka Bus Stop,
              Kalyan–Shilphata Road,
              Nandivali Gaon,
              Kalyan, Maharashtra 421306
            </p>

          </div>

          <div className="contactpg-card">

            <h3>📞 Phone</h3>

            <p>Shadab: 7977113236</p>
            <p>Sarfraz: 8108729945 </p>
            <p>Shahnawaz: 7021416059</p>

          </div>

          <div className="contactpg-card">

            <h3>✉️ Email</h3>

            <p>shadab.choudhari@gmail.com</p>

          </div>

          <div className="contactpg-card">

            <h3>🕒 Working Hours</h3>

            <p>Monday - Sunday : 9:00 AM - 7:00 PM</p>

          

          </div>

        </div>

        <div className="contactpg-right">

          <h2>Request A Quote</h2>

         <form ref={form} onSubmit={sendEmail}>

  <input
    type="text"
    name="user_name"
    placeholder="Your Name"
    required
  />

  <input
    type="email"
    name="user_email"
    placeholder="Email Address"
    required
  />

  <input
    type="text"
    name="user_phone"
    placeholder="Phone Number"
    required
  />

  <input
    type="text"
    name="material_required"
    placeholder="Material Required"
    required
  />

  <textarea
    name="project_details"
    placeholder="Tell us about your project..."
    required
  ></textarea>

  <button type="submit">
    Send Inquiry
  </button>

</form>

        </div>

      </section>

      {/* MAP */}

      <section className="contactpg-map-section">

        <h2>Find Us On Map</h2>

        <iframe
          title="Abdul Hamid Timber Mart"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.3289359896085!2d73.11840107715689!3d19.224491000934723!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be795c7f7602bc7%3A0xdc2c88214b2016ba!2sABDUL%20HAMID%20TIMBER%20MART!5e0!3m2!1sen!2sin!4v1780950009168!5m2!1sen!2sin"
          loading="lazy"
        ></iframe>

      </section>

      {/* FAQ */}

      <section className="contactpg-faq-section">

        <span>FAQ</span>

        <h2>
          Frequently Asked Questions
        </h2>

        <div className="contactpg-faq-grid">

          <div className="contactpg-faq-card">
            <h3>
              Do you supply bulk orders?
            </h3>

            <p>
              Yes, we cater to builders,
              contractors and large projects.
            </p>
          </div>

          <div className="contactpg-faq-card">
            <h3>
              Do you provide delivery?
            </h3>

            <p>
              Yes, delivery options are available
              depending on location and order size.
            </p>
          </div>

          <div className="contactpg-faq-card">
            <h3>
              What materials do you supply?
            </h3>

            <p>
              Timber, plywood, bamboo,
              GI sheets and construction materials.
            </p>
          </div>

        </div>

      </section>

    </div>
    </>
  );
}

export default Contact;