import "../styles/About.css";
import { Link } from "react-router-dom";
import constructionImg from "../assets/Impose.png";
import { Helmet } from "react-helmet-async";



function About() {
  return (

        <>
      <Helmet>
       <title>About Us | Timber, Plywood & Building Material Supplier in Kalyan</title>

       <meta
  name="description"
  content="Learn about Abdul Hamid Timber Mart, a trusted building material supplier in Kalyan since 1984. We supply shuttering plywood, centring materials, silver wood, bamboo, GI sheets and timber for construction projects."
/>

<link
  rel="canonical"
  href="https://abdulhamidtimbermart.in/about"
/>
      </Helmet>
    <div className="about-page">

      {/* HERO */}

      <section className="about-hero">

        <div className="hero-bg-text">
          SINCE 1984
        </div>

        <span className="hero-tag">
          OUR LEGACY
        </span>

        <h1>
          More Than A Timber Store.
          <br />
          A Foundation For Thousands
          Of Construction Dreams.
        </h1>

       
<p className="hero-description">
  For over four decades, we've earned the trust of builders, contractors, and
  homeowners by delivering dependable service, consistent quality, and honest
  business practices. Every order we fulfill reflects our commitment to helping
  customers build stronger, safer, and long-lasting structures with confidence.
</p>

      </section>

      {/* TIMELINE */}

      <section className="timeline-section">

        <div className="timeline-heading">

          <span>OUR JOURNEY</span>

          <h2>
            Four Decades Of
            Trust & Excellence
          </h2>

        </div>

        <div className="timeline">

          <div className="timeline-item">

            <div className="timeline-year">
              1984
            </div>

            <h3>Business Founded</h3>

            <p>
              Abdul Hamid Timber Mart began its journey
              with a commitment to quality timber and
              honest service.
            </p>

          </div>

          <div className="timeline-item">

            <div className="timeline-year">
              1998
            </div>

            <h3>Expanded Inventory</h3>

            <p>
              Added premium plywood, bamboo and
              construction materials to serve
              larger projects.
            </p>

          </div>

          <div className="timeline-item">

            <div className="timeline-year">
              2012
            </div>

            <h3>Regional Growth</h3>

            <p>
              Became a trusted supplier for contractors,
              developers and infrastructure projects
              across the region.
            </p>

          </div>

          <div className="timeline-item">

            <div className="timeline-year">
              Today
            </div>

            <h3>Industry Trusted</h3>

            <p>
              Proudly serving thousands of customers
              while maintaining the same values
              since day one.
            </p>

          </div>

        </div>

      </section>

      {/* STORY SECTION */}

      <section className="story-section">

        <div className="story-image">
          
<img src={constructionImg} alt="Construction" />

        </div>

        <div className="story-content">

      <span>OUR STORY</span>

<h2>
  Building Relationships
  Before Buildings
</h2>

<p>
  At Abdul Hamid Timber Mart, we believe that every successful construction project begins with reliable materials and trustworthy partnerships. Since our journey began in 1984, we have remained committed to supporting builders, contractors, developers, and homeowners with dependable products and honest service.
</p>

<p>
  From residential homes and commercial spaces to infrastructure developments, our materials have contributed to countless projects across Kalyan, Mumbai, Thane, and surrounding regions. Every delivery reflects our dedication to quality, consistency, and customer satisfaction.
</p>

<p>
  Over the years, we have grown through long-term relationships, built on transparency, fair pricing, and a customer-first approach. We understand that every project has unique requirements, which is why we focus on providing reliable solutions backed by industry knowledge and personalized support.
</p>

<p>
  More than just supplying construction materials, we take pride in being a trusted partner throughout the building journey. Our goal is to help every customer complete their project with confidence, knowing they have chosen quality products from a supplier they can rely on.
</p>


        </div>

      </section>

      {/* BIG STATS */}



{/* MATERIAL SHOWCASE */}


{/* WHY TRUST US */}

<section className="trust-section">

  <span>WHY CONTRACTORS TRUST US</span>

  <h2>
    Built On Reliability,
    Not Promises
  </h2>

  <div className="trust-grid">

    <div className="trust-card">

      <h3>Premium Quality</h3>

      <p>
        Every product is carefully selected to
        meet professional construction standards.
      </p>

    </div>

    <div className="trust-card">

      <h3>Full Transparency</h3>

      <p>
        We believe in honest business. Our printed bills clearly detail rates, CFT, and RFT measurements so our customers always have a clear understanding of their purchase..
      </p>

    </div>

    <div className="trust-card">

      <h3>Reliable Stock</h3>

      <p>
        Consistent inventory availability for
        uninterrupted project execution.
      </p>

    </div>

    <div className="trust-card">

      <h3>40+ Years Trust</h3>

      <p>
        A reputation built over decades through
        honesty and customer satisfaction.
      </p>

    </div>

  </div>

</section>

{/* CTA */}

<section className="about-cta">

  <div className="cta-content">

    <span>READY TO BUILD?</span>

  <h2>
  Let's Discuss Your
  Next Project
</h2>

<p>
  Whether you're a homeowner, contractor, builder, or developer, our team is ready to help you choose the right construction materials for your project. From expert guidance and competitive pricing to timely delivery, we're committed to providing reliable solutions that keep your construction moving forward with confidence.
</p>


  <Link to="/contact">
  <button>
    Contact Us
  </button>
</Link>

  </div>

</section>

    </div>
    </>
  );
}

export default About;