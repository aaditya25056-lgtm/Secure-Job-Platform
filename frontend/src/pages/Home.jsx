import JobCard from "../components/JobCard";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-card">
          <div className="hero-grid">
            <div>
              <h1 style={{ fontSize: "42px" }}>
                Find a job that aligns with <br />
                your interests and skills
              </h1>
              <p>
                Thousands of jobs in all the leading sectors are waiting for you.
              </p>

              <div className="search-box">
                <input placeholder="Job title, keyword..." />
                <input placeholder="Location" />
                <button className="btn-primary">Find Job</button>
              </div>
            </div>

            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
              style={{
                width: "120%",
                marginLeft: "40px",
              }}
            />
          </div>
        </div>
      </section>

      <section className="container">
        <h2 style={{ textAlign: "center" }}>Featured Jobs</h2>
        <p style={{ textAlign: "center", color: "#0a66c2" }}>
          Choose jobs from the top employers and apply for the same.
        </p>

        <div className="jobs-grid">
          <JobCard title="Technical Support Specialist" company="Google Inc." location="New Delhi, India" type="PART-TIME" salary="₹70k–75k" logo="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" />
          <JobCard title="Senior UI/UX Designer" company="Apple" location="Hyderabad, India" type="FULL-TIME" salary="60k–65k"  logo="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" />
          <JobCard title="Marketing Officer" company="IBM" location="Bangalore, India" type="PART-TIME" salary="₹45k–55k"  logo="https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" />
        </div>
      </section>

      <section className="container">
        <h3 style={{ textAlign: "center", color: "#272626" }}>
          Top companies hiring now
        </h3>

        <div className="companies">
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/6/64/Cisco_logo.svg" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" />
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <h4>AlwaysApply</h4>
            <p>📞 +91 9591776078</p>
            <p>📍 Old Delhi, India</p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <p>About</p>
            <p>Contact</p>
            <p>Admin</p>
          </div>

          <div>
            <h4>Candidate</h4>
            <p>Browse Jobs</p>
            <p>Saved Jobs</p>
          </div>

          <div>
            <h4>Employers</h4>
            <p>Post a Job</p>
            <p>Applications</p>
          </div>
        </div>

        <p style={{ textAlign: "center", marginTop: "40px", fontSize: "13px" }}>
          © 2024 AlwaysApply – Job Portal
        </p>
      </footer>
    </>
  );
}