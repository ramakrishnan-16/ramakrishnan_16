import React from "react";

const About = () => {
  return (
    <section id="about" className="py-5 bg-light">
      <div className="container">
        <div
          className="card rounded-4 p-5 m-4"
          style={{
            minHeight: "530px",
            border: "6px solid rgba(13, 110, 253, 0.1)",
          }}
        >
          <h2 className="fw-bold text-center mb-4">About Me</h2>

          <div className="text-secondary fs-6">
            <p>
              I’m <span className="fw-semibold text-dark">J Ramakrishnan</span>, an AI/ML Engineer and 
              Full-Stack Developer from <span className="text-dark">Haripad, Kerala</span>, currently based in 
              <span className="text-dark"> Kochi, India</span>. With a strong academic foundation in Computer Applications 
              (<strong>BCA</strong> & <strong>MCA</strong>), I build practical, intelligent, and scalable solutions 
              across Artificial Intelligence, Data Science, Machine Learning, and Full-Stack Development.
            </p>

            <p className="mb-3">
              I have completed a <strong>Data Science & Machine Learning Internship</strong> at 
              <span className="text-dark"> Luminar Technolab</span>, where I gained hands-on experience in 
              Python, Data Science, Machine Learning, Deep Learning, Generative AI, AWS Cloud, and Power BI. 
              I continue to expand my expertise in <strong>LLMs, RAG, AI Agents, NLP, and emerging AI technologies</strong>.
            </p>

            <p className="mb-3">
              I also have <strong>3 years of freelance Full-Stack Development experience</strong>, where I designed 
              and developed web applications, RESTful APIs, backend systems, and data-driven solutions using 
              technologies such as <strong>Python, Java, Django, FastAPI, React.js, Node.js, MySQL, PostgreSQL, 
              and MongoDB</strong>. This experience strengthened my software engineering, problem-solving, 
              and end-to-end development capabilities.
            </p>

            <p>
              I’m currently <strong>Open to Work</strong> and looking to contribute to innovative teams where I can 
              apply my skills in <strong>AI/ML, Generative AI, Data Science, and Full-Stack Development</strong> while continuing to learn, grow, and build impactful technology solutions.
            </p>
          </div>

          <div className="text-center mt-5 d-flex justify-content-center gap-3">
            <a
              href="https://www.linkedin.com/in/ramakrishnan16/"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-primary py-2 rounded-3 equal-btn"
            >
              View LinkedIn
            </a>

            <a
              href="#contact"
              className="btn btn-outline-dark py-2 rounded-3 equal-btn"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;