import "./About.css";

function About() {
  return (
    <div className="about-page">

      {/* Banner */}
      <div className="about-banner">
        <h1>About M G University</h1>
      </div>

      {/* About Description */}
      <section className="about-description">
        <p>
          MG University was established in 1995 by the visionary Founder Chancellor Prof. Dr. Manoj and Co-Founder Dr. Lakshmi kanth, with a mission to foster innovative leaders who drive technological and societal progress in India. Nestled in the heart of Chennai, our university opens doors to students from diverse backgrounds, delivering world-class education through state-of-the-art infrastructure, expert faculty, and vibrant co-curricular programs that nurture well-rounded individuals ready to excel globally
        </p>

        <p>
         We offer 24 Undergraduate (UG) and 20 Postgraduate (PG) programs, alongside Ph.D. opportunities in Engineering, Computer Science, Business Management, Biotechnology, and Humanities, serving over 16,000 students, 900 Ph.D. scholars, and 850 committed faculty members. Students benefit from guest lectures by industry pioneers and collaborations with top international universities, with 20% of our graduates securing admissions abroad each year and the rest landing placements in leading firms like TCS, Infosys, and global tech giants. Many complete internships at prestigious organizations in India and overseas, building real-world expertise.
        </p>

        <p>
          Accredited with an NAAC 'A++' grade (CGPA 3.57/4.00) valid until 2028, MG University holds UGC Category-1 status and 12(B) recognition, enabling enhanced research funding. In NIRF 2024 rankings, we ranked 72nd in Engineering, 85th in Universities, and 11-25 in Innovation. We're also featured in QS Asia and Times Higher Education rankings. With MoUs alongside 250+ institutions in 35 countries, our Technology Incubator has nurtured 400 startups, securing Rs. 25 Cr in seed funding. We've earned 120+ R&D grants worth Rs. 85 Cr from DST, ISRO, and international partners, plus the ISTE Award for Excellence in Technical Education 2024. Beyond academics, 35+ clubs, NSS, NCC (Army, Navy, Air Wings), sports, arts, and music ensure holistic growth.
        </p>
      </section>

      {/* Vision Section */}
      <section className="vision-section">
        <h2>Our Vision</h2>

        <div className="vision-grid">
          <div className="vision-card">
            <h3>Global Excellence</h3>
            <p>To become a globally recognized center of academic excellence.</p>
          </div>

          <div className="vision-card">
            <h3>Innovation & Research</h3>
            <p>Promoting research and technological advancements.</p>
          </div>

          <div className="vision-card">
            <h3>Leadership Development</h3>
            <p>Developing leaders with strong ethical values.</p>
          </div>
        </div>
      </section>

      {/* Organogram Section */}
      <section className="organogram-section">
        <h2>Organogram</h2>
        <img src="/oran.jpg" alt="University Organogram" />
      </section>

      {/* Leadership Section */}
      <section className="leadership-section">
        <h2>Leadership Team</h2>

        <div className="leadership-grid">

          <div className="leader-card">
            <img src="/one.png" alt="Chancellor" />
            <h3>Dr. Lakshmi kanth</h3>
            <p>Chancellor</p>
          </div>

          <div className="leader-card">
            <img src="/two.png" alt="Vice Chancellor" />
            <h3>Dr. Mythri</h3>
            <p>Vice Chancellor</p>
          </div>

          <div className="leader-card">
            <img src="/three.png" alt="Registrar" />
            <h3>Mr. vivek</h3>
            <p>Registrar</p>
          </div>

        </div>
      </section>

    </div>
  );
}

export default About;