"use client"
import "./AboutUs.css"
import Deepak from "../assets/imagess/deepak.jpg"
import Saloni from "../assets/imagess/saloni.jpg"

const AboutUs = () => {
  return (
    <div className="about-us">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1 className="about-hero-title">About Tailorix</h1>
          <p className="about-hero-subtitle">
            Connecting skilled tailors with customers who value quality craftsmanship
          </p>
          <div className="about-hero-description">
            <p>
              We believe that every piece of clothing should tell a story of precision, passion, and personal touch.
              Tailorix bridges the gap between traditional tailoring excellence and modern convenience.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="brand-story">
        <div className="container">
          <div className="story-content">
            <h2 className="section-title">Our Story</h2>
            <div className="story-text">
              <p>
                Tailorix was born from a simple observation: in our fast-paced digital world, the art of custom
                tailoring was becoming increasingly difficult to access. We saw talented tailors struggling to reach
                customers, while people who valued quality craftsmanship couldn't easily find skilled artisans in their
                area.
              </p>
              <p>
                Our mission is to preserve and celebrate the timeless craft of tailoring by making it accessible to
                everyone. We've created a platform where master tailors can showcase their skills, build their
                businesses, and connect with customers who appreciate the difference that custom-made clothing makes.
              </p>
              <p>
                Every stitch tells a story, every measurement matters, and every garment is a testament to the
                collaboration between skilled hands and personal vision. At Tailorix, we're not just connecting people –
                we're weaving together a community that values quality, craftsmanship, and the perfect fit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="founders-section">
        <div className="container">
          <h2 className="section-title">Meet Our Founders</h2>
          <div className="founders-grid">
            <div className="founder-card">
              <div className="founder-image">
                <img src={Deepak} alt="Founder 1" />
              </div>
              <div className="founder-info">
                <h3 className="founder-name">Deepak Sharma</h3>
                <p className="founder-title">Co-Founder</p>
                <p className="founder-description">
                  Meet Deepak, the tech brain behind Tailorix. With a passion for solving real-world problems, he’s building a platform where fashion meets convenience. His vision is to empower local tailors and simplify custom stitching for every Indian household — all through smart technology and dedication.
                </p>
                {/* <p className="founder-quote">
                  "Every great garment starts with understanding – understanding the craft, the customer, and the story
                  we want to tell together."
                </p> */}
              </div>
            </div>
            <div className="founder-card">
              <div className="founder-image">
                <img src={Saloni} alt="Founder 2" />
              </div>
              <div className="founder-info">
                <h3 className="founder-name">Saloni Sachdeva</h3>
                <p className="founder-title">Co-Founder</p>
                <p className="founder-description">
                  Say hello to Saloni, the creative soul of Tailorix. With a deep love for fabrics and design, she brings elegance, empathy, and detail to the brand. Her focus on quality, customer experience, and fashion trends helps shape every stitch Tailorix delivers with love.
                </p>
                {/* <p className="founder-quote">
                  "Technology should amplify human creativity, not replace it. We're building tools that help talented
                  artisans reach their full potential."
                </p> */}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <h2 className="section-title">Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <h3>Quality Craftsmanship</h3>
              <p>We celebrate the artistry and skill that goes into every handmade garment.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h3>Community First</h3>
              <p>Building strong relationships between tailors and customers is at our core.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <h3>Innovation</h3>
              <p>Leveraging technology to make traditional craftsmanship more accessible.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutUs
