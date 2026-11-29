import React from "react";

const Skills = () => {
  const skills = [
    {
      title: "Programming Languages",
      items: ["Python", "JavaScript", "Java", "PHP", "SQL", "C", "C++"],
      icon: "bi-terminal",
    },
    {
      title: "Frontend Development",
      items: ["HTML5", "CSS3", "Bootstrap", "React.js", "Next.js"],
      icon: "bi-laptop",
    },
    {
      title: "Backend Development",
      items: ["Node.js", "Express.js", "FastAPI", "Flask", "Django"],
      icon: "bi-cpu",
    },
    {
      title: "Databases",
      items: ["MySQL", "PostgreSQL", "MongoDB", "Redis"],
      icon: "bi-database",
    },
    {
      title: "API Development & Security",
      items: [
        "REST APIs",
        "API Integration",
        "Postman",
        "JWT Authentication",
        "Role-Based Access Control (RBAC)",
        "Authentication & Authorization",
      ],
      icon: "bi-shield-lock",
    },
    {
      title: "Cloud & DevOps",
      items: ["AWS", "Docker", "Git", "GitHub Actions", "CI/CD", "MLOps"],
      icon: "bi-cloud",
    },
    {
      title: "Generative AI",
      items: [
        "Large Language Models (LLMs)",
        "Retrieval-Augmented Generation (RAG)",
        "LangChain",
        "Prompt Engineering",
        "AI Agents",
      ],
      icon: "bi-stars",
    },
    {
      title: "Natural Language Processing",
      items: [
        "Text Preprocessing",
        "Tokenization",
        "Text Vectorization",
        "Word Embeddings",
        "BERT",
        "Transformer Models",
      ],
      icon: "bi-chat-square-text",
    },
    {
      title: "Machine Learning",
      items: [
        "Scikit-learn",
        "Supervised Learning",
        "Unsupervised Learning",
        "Regression",
        "Classification",
        "Clustering",
        "Feature Engineering",
        "Model Evaluation",
        "Cross-Validation",
        "Hyperparameter Tuning",
      ],
      icon: "bi-robot",
    },
    {
      title: "Deep Learning & Computer Vision",
      items: [
        "PyTorch",
        "TensorFlow",
        "Artificial Neural Networks (ANN)",
        "Convolutional Neural Networks (CNN)",
        "Recurrent Neural Networks (RNN)",
        "LSTM",
        "OpenCV",
        "YOLO",
        "MediaPipe",
        "OCR",
      ],
      icon: "bi-eye",
    },
    {
      title: "Data Science & Analytics",
      items: [
        "Data Analysis",
        "Data Cleaning",
        "Data Preprocessing",
        "Exploratory Data Analysis (EDA)",
        "Statistical Analysis",
        "Data Visualization",
        "Pandas",
        "NumPy",
        "SciPy",
        "Matplotlib",
        "Seaborn",
      ],
      icon: "bi-bar-chart",
    },
    {
      title: "Business Intelligence",
      items: [
        "Microsoft Excel",
        "Power BI",
        "Data Modeling",
        "DAX",
        "Dashboard Development",
      ],
      icon: "bi-pie-chart",
    },
    {
      title: "Data Engineering",
      items: [
        "Apache Spark",
        "Apache Kafka",
        "ETL Pipelines",
        "Data Warehousing",
      ],
      icon: "bi-diagram-3",
    },
    {
      title: "Software Engineering",
      items: [
        "Object-Oriented Programming (OOP)",
        "Data Structures & Algorithms (DSA)",
        "System Design",
        "Software Testing",
        "PyTest",
        "Jest",
        "Agile",
        "Scrum",
        "Documentation",
      ],
      icon: "bi-code-slash",
    },
    {
      title: "Web Technologies",
      items: ["HTTP", "HTTPS", "WebSockets"],
      icon: "bi-globe2",
    },
  ];

  return (
    <section id="skills" className="text-dark bg-light pt-4 pb-5">
      <div className="container">
        <h2 className="text-center fw-bold mb-3 text-dark">Skills</h2>

        <div className="row g-3">
          {skills.map((category, index) => (
            <div key={index} className="col-lg-6 col-md-6">
              <div
                className="p-4 rounded-4 position-relative h-100"
                style={{
                  background:
                    "linear-gradient(145deg, #ffffff 0%, #f0f6ff 100%)",
                  border: "1px solid rgba(13, 110, 253, 0.15)",
                  boxShadow: "0 3px 6px rgba(0, 0, 0, 0.04)",
                  transition:
                    "transform 0.3s ease, box-shadow 0.3s ease, border 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow =
                    "0 6px 14px rgba(13, 110, 253, 0.18)";
                  e.currentTarget.style.border =
                    "1px solid rgba(13, 110, 253, 0.45)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 3px 6px rgba(0, 0, 0, 0.04)";
                  e.currentTarget.style.border =
                    "1px solid rgba(13, 110, 253, 0.15)";
                }}
              >
                <div className="d-flex align-items-center mb-2">
                  <i
                    className={`bi ${category.icon} text-primary fs-5 me-2`}
                  ></i>
                  <h5 className="fw-semibold mb-0">{category.title}</h5>
                </div>

                <div className="d-flex flex-wrap gap-3">
                  {category.items.map((skill, i) => (
                    <span
                      key={i}
                      className="badge bg-light text-dark small px-2 py-1"
                      style={{
                        border: "1px solid rgba(13, 110, 253, 0.25)",
                        borderRadius: "10px",
                        transition: "all 0.3s ease",
                        fontSize: "0.72rem",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background =
                          "rgba(13, 110, 253, 0.12)";
                        e.currentTarget.style.color = "#0d6efd";
                        e.currentTarget.style.border =
                          "1px solid rgba(13, 110, 253, 0.6)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "#f8faff";
                        e.currentTarget.style.color = "#212529";
                        e.currentTarget.style.border =
                          "1px solid rgba(13, 110, 253, 0.25)";
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;