import React from "react";
import { Button } from "react-bootstrap";

const Projects = () => {
  const projects = [
    {
        title: "AI Resume ATS Analyzer",
        description:
          "AI Resume ATS Analyzer is an AI-powered resume analysis platform that evaluates resumes against specific job descriptions to assess ATS compatibility. The system extracts and preprocesses resume content, analyzes job requirements, identifies matching and missing skills and keywords, evaluates experience, education, projects, and formatting, and generates personalized improvement suggestions. It also uses AI to rewrite resumes into ATS-friendly versions while preserving truthful candidate information. The platform is built with a modular AI architecture using LangChain and Google Gemini for intelligent resume analysis and generation.",
        tech: "Python, FastAPI, JavaScript, React.js, Vite, Bootstrap, Google Gemini, LangChain, Large Language Models (LLMs), Natural Language Processing (NLP), Prompt Engineering, REST APIs, Docker, Docker Compose, Nginx, Git, GitHub, GitHub Actions, CI/CD",
        github: "https://github.com/ramakrishnan-16/ai-resume-ats-analyzer",
      },
    {
        title: "Multilingual AI Content Moderation Platform",
        description:
          "Multilingual AI Content Moderation Platform is an AI-powered content moderation system that analyzes user-generated and social media content to detect and classify harmful content across multiple languages. The system preprocesses and analyzes text using NLP and Transformer-based models to identify hate speech, offensive content, harassment, threats, spam, and safe content, while generating confidence scores for predictions. It integrates Google Gemini for LLM-based validation and provides a modular architecture with a Next.js frontend, Node.js backend, FastAPI AI inference service, MongoDB database, and dedicated machine learning training pipeline.",
        tech: "Python, FastAPI, JavaScript, Next.js, React.js, Node.js, Express.js, MongoDB, Redis, Google Gemini, Transformers, Large Language Models (LLMs), Natural Language Processing (NLP), Machine Learning, MLOps, ML Training Pipelines, Text Classification, Language Detection, REST APIs, JWT Authentication, Docker, Docker Compose, Git, GitHub, GitHub Actions, CI/CD",
        github: "https://github.com/ramakrishnan-16/multilingual-ai-content-moderation-platform",
      },
    {
        title: "Customer 360 Analytics Platform",
        description:
          "Customer 360 Analytics Platform is an end-to-end data engineering and business intelligence platform that integrates customer, order, product, payment, support, website, marketing, and feedback data into a centralized customer view. The platform performs Python-based ETL for data extraction, validation, cleaning, transformation, feature engineering, and loading into a PostgreSQL dimensional data warehouse using a star schema. Apache Spark is used for large-scale batch processing and analytical workloads, while SQL is used to generate business metrics, analytical queries, and reporting views. Apache Airflow orchestrates automated ETL and scheduled data pipelines. Advanced analytics include RFM analysis, customer segmentation, churn prediction, customer lifetime value, cohort analysis, revenue analysis, product analysis, and customer activity analysis. Power BI connects to the PostgreSQL warehouse to provide interactive dashboards for Executive Analytics, Customer 360, Sales Analytics, and Customer Segmentation.",
        tech: "Python, PostgreSQL, SQL, PySpark, Apache Spark, Apache Airflow, ETL, Data Engineering, Data Warehouse, Star Schema, RFM Analysis, Customer Segmentation, Churn Prediction, Customer Lifetime Value, Cohort Analysis, Power BI, Power BI Dashboards, Pandas, NumPy, Scikit-learn, Git, GitHub, pgAdmin",
        github: "https://github.com/ramakrishnan-16/customer-360-analytics-platform",
      },
    {
        title: "Real-Time Sales Analytics Platform",
        description:
          "Real-Time Sales Analytics Platform is an end-to-end streaming data analytics system that generates synthetic sales transactions and publishes them to Apache Kafka for real-time processing. The system consumes, validates, transforms, and analyzes sales events, calculates real-time KPIs such as revenue, orders, average order value, and product/location performance, and stores processed transactions in PostgreSQL using SQLAlchemy. Power BI connects to PostgreSQL through DirectQuery to provide interactive dashboards for Sales Overview, Product Analytics, and Customer Analytics. The project also includes Docker-based infrastructure and Pytest-based unit and integration testing.",
        tech: "Python, Apache Kafka, Kafka Producer, Kafka Consumer, PostgreSQL, SQLAlchemy, Pydantic, SQL, Power BI, Power BI DirectQuery, Docker, Docker Compose, Pytest, Unit Testing, Integration Testing, JSON, Git, GitHub, pgAdmin",
        github: "https://github.com/ramakrishnan-16/real-time-sales-analytics-platform",
      },
    {
        title: "Browser Automation System",
        description:
          "Browser Automation System is an AI-powered web automation platform that executes natural language instructions to automate browser tasks such as web navigation, searching, form filling, data extraction, screenshot capture, scrolling, and workflow execution. The system converts user instructions into structured automation steps, executes them using Playwright, and provides real-time execution logs, task history, and export capabilities through a full-stack web application. The platform is designed with an extensible AI architecture to support intelligent task planning, and multi-step browser system execution.",
        tech: "Python, FastAPI, Natural Language Processing, Playwright, JavaScript, Node.js, Express.js, React.js, MongoDB, REST APIs, JWT Authentication, Web Automation, AI Agent Architecture",
        github: "https://github.com/ramakrishnan-16/browser-automation-system",
      },
    {
        title: "Global RAM Price Trend Analysis",
        description:
          "Global RAM Price Trend Analysis is a Business Intelligence project that analyzes RAM pricing trends across multiple regions, countries, DDR generations, brands, and marketplaces through interactive Power BI dashboards. The project uses a Python-generated dataset with normalized multi-currency pricing to provide consistent global comparisons. It features a star schema data model, dynamic KPIs, DAX measures, and interactive visualizations to analyze yearly price trends, regional and country-wise pricing, DDR generation performance, brand revenue, online versus retail marketplace pricing, and revenue distribution. The solution enables users to identify pricing patterns, benchmark market performance, and gain actionable insights for business decision-making through intuitive and data-driven dashboards.",
        tech: "Python, Power BI, DAX, Star Schema, Data Modeling, Multi-Currency Data Normalization, KPI Development, Data Visualization, Regional & Country-wise Analysis, Brand Revenue Analysis, Marketplace Comparison Analysis, Trend Analysis, Pandas, NumPy, Git, GitHub",
        github: "https://github.com/ramakrishnan-16/global-ram-price-trend-analysis",
      },
    {
        title: "Superstore Sales & Profitability Analytics Dashboard",
        description:
          "Superstore Sales & Profitability Analytics Dashboard is a Power BI-based business intelligence solution that transforms raw retail sales data into interactive, decision-ready insights across Sales, Profit, and Customer Demographics. The system consolidates category, segment, regional, and customer-level data into a unified data model, enabling real-time KPI tracking such as Current vs. Previous Year Sales/Profit, YoY Growth %, and Average Sales/Profit per Unit. The dashboard delivers multi-page analytical views with dynamic visuals, cross-filtering, and drill-down capabilities, including sales and profit breakdowns by category, segment, and region, top-performing products, and top valuable customers. The platform is designed with a clean, navigable UI architecture to support fast, data-driven business decision-making.",
        tech: "PPower BI, DAX, Data Modeling, KPI Development, YoY Growth Analysis, Cross-Filtering, Drill-Down Analytics, Customer Segmentation Analysis, Category & Regional Sales Analysis, Dashboard UI Design, Git, GitHub",
        github: "https://github.com/ramakrishnan-16/superstore-sales-profitability-analytics-dashboard",
      },
    {
        title: "Hate Comment Detection System",
        description:
          "Hate Comment Detection System analyzes user comments using NLP and deep learning to identify and block harmful or abusive language before it appears on a platform. The system uses a Transformer-based model for English comment analysis and integrates keyword-based filtering for Malayalam and Manglish terms, enabling efficient multilingual comment moderation in real time.",
        tech: "Python, Natural Language Processing (NLP), Deep Learning (BERT / Transformers), Django REST Framework, Next.js, React",
        github: "https://github.com/ramakrishnan-16/hate-comment-detection-system",
      },
    {
        title: "AI Blind Spot Object Detection System",
        description:
          "AI Blind Spot Object Detection System monitors vehicle blind spots in real time using computer vision and deep learning. The system integrates multiple camera views (front, left, right, and rear) to detect nearby objects such as pedestrians, cars, trucks, buses, motorbikes, and bicycles. Using YOLOv8 for object detection and distance estimation based on bounding box width, the system highlights detected objects with colored bounding boxes, indicating proximity levels. When an object enters a critical distance threshold, the system emits an audible alert to warn the driver, helping prevent accidents in blind spot areas. This solution enhances driver awareness and vehicle safety by providing real-time monitoring and alerting for potential hazards.",
        tech: "Python, Computer Vision, Deep Learning, OpenCV, Streamlit, Ultralytics YOLO, NumPy, Winsound",
        github: "https://github.com/ramakrishnan-16/ai-blind-spot-object-detection-system",
      },
    {
        title: "AI Smart Classroom Attention Detector",
        description:
          "AI Smart Classroom Attention Detector monitors student engagement during classes using computer vision and deep learning techniques. The system analyzes webcam video in real time to detect facial features, eye activity, and head orientation to determine whether students are attentive, sleeping, or looking away from the class. When inattentive behavior such as sleeping is detected, the system highlights the student with a red bounding box and automatically captures an image for monitoring purposes. The system also identifies cases where a student’s head is turned but still directed toward the classroom, enabling more realistic attention analysis. This solution helps teachers track classroom engagement and improve the effectiveness of virtual learning environments.",
        tech: "Python, Computer Vision, Deep Learning, OpenCV, MediaPipe, Streamlit, NumPy",
        github: "https://github.com/ramakrishnan-16/ai-smart-classroom-attention-detector",
      },
      {
        title: "AI-Based Employee Attendance Tracking System",
        description:
          "AI-Based Employee Attendance Tracking System uses computer vision and facial recognition to automatically detect and record employee attendance through a webcam. The system compares real-time face encodings with registered employee images and marks attendance with the employee’s name, date, and time. It also detects unknown faces, highlights them, and allows quick registration of new employees for future recognition, enabling an efficient and contactless attendance process.",
        tech: "Python, Computer Vision, Deep Learning, OpenCV, Face Recognition, NumPy, Pandas",
        github: "https://github.com/ramakrishnan-16/ai-based-employee-attendance-tracking-system",
      },
     {
      title: "Emotion-Based Music Recommendation System",
      description:
        "Emotion-Based Music Recommendation System analyzes user emotions from text using NLP and provides real-time, personalized music recommendations. It supports automatic emotion detection and manual mood selection, maps emotions to suitable genres, and delivers multi-language YouTube music playback with reliable keyword-based fallback.",
      tech: "Python, Streamlit, Transformers (Emotion Classification), PyTorch, NLP, Machine Learning (Classification & Mapping), yt-dlp, YouTube Integration",
      github: "https://github.com/ramakrishnan-16/emotion-based-music-recommendation-system",
    },
    {
      title: "Resume ATS Score Predictor",
      description:
        "Resume ATS Score Predictor is a full-stack web application that analyzes resumes and predicts their compatibility with Applicant Tracking Systems (ATS). It generates an ATS score (0–100) with verdict-based feedback and improvement suggestions by evaluating resume structure, formatting, readability, and key sections across all industries.",
      tech: "Python, Django REST Framework, Next.js (React), Bootstrap, Rule-based NLP, pdfplumber, python-docx, PySpellChecker, REST APIs",
      github: "https://github.com/ramakrishnan-16/resume-predictor-system",
    },
    {
      title: "Device Health Prediction",
      description:
        "A Python–Streamlit application that monitors hardware performance metrics and predicts device health using machine learning. It preprocesses data with Pandas and NumPy, and trains models using Scikit-learn. Joblib enables fast model deployment, while WMI, PyUSB, PyWinUSB, and PyWin32 support real-time system and sensor data collection for accurate health predictions.",
      tech: "Python, Streamlit, Pandas, NumPy, Scikit-learn, Joblib",
      github: "https://github.com/ramakrishnan-16/device-health-prediction-system",
    },
    {
      title: "ATM Simulator System",
      description:
        "A Python-based ATM system with admin and user roles. Admins can add, view, or delete users, each assigned a random account number stored in CSV-style text file (users.txt). Users set their PIN on first login and can check balance, deposit, or withdraw. Account numbers are masked for security, with all updates saved persistently.",
      tech: "Python",
      github: "https://github.com/ramakrishnan-16/atm-simulator",
    },
    {
      title: "Vehicle Parking Management System",
      description:
        "A web-based PHP application to manage vehicle parking slots efficiently. Users can register, log in, book slots, and make payments via card or cash. The system ensures time-based slot validation, user role access, and profile management.",
      tech: "PHP, MySQL, HTML, CSS (Bootstrap), JavaScript",
      github: "https://github.com/ramakrishnan-16/vehicle-parking-management-system",
    },
    {
      title: "Auction Site",
      description:
        "A full-stack web application that enables users to create, manage, and participate in online auctions. The platform supports real-time auction listings, bidding, and user authentication. The backend is powered by Node.js, Express, and MongoDB, while the frontend is built with React (Vite) and styled using Bootstrap for a responsive UI.",
      tech: "MongoDB, Express.js, React.js, Node.js, Bootstrap",
      github: "https://github.com/ramakrishnan-16/auction-site",
    },
    {
      title: "File Encryption and Decryption Tool using C",
      description:
        "File Encryption and Decryption Tool in C, A simple command-line tool for encrypting and decrypting files using Caesar and XOR ciphers. Includes interactive prompts, file handling, and customizable keys for secure text file operations.",
      tech: "C Programming",
      github: "https://github.com/ramakrishnan-16/file-encryption-tool",
    },
    {
      title: "Face Authentication System",
      description:
        "The face authentication system is a main project of MCA curriculum. A face authentication system built using Python and Django, integrating machine learning for real-time facial recognition and MySQL for data storage. It offers a reliable and modern alternative to traditional login methods.",
      tech: "Python, Django, MySQL, Machine Learning (Real-Time Facial Recognition), OpenCV, HTML, CSS, JavaScript.",
      github: "https://github.com/ramakrishnan-16/face-authentication-system",
    },
    {
      title: "Tourism Management System",
      description:
        "The Tourism Management System is a mini project for the MCA program, designed to streamline the management of tourism-related operations. This system offers a comprehensive solution for managing tour packages, bookings, and customer interactions, providing an efficient platform for both administrators and users to handle various aspects of tourism management.",
      tech: "HTML5, CSS3, Javascript, PHP, MySQL",
      github: "https://github.com/ramakrishnan-16/tourism-management-system",
    },
    {
      title: "Attendance Management System",
      description:
        "The Attendance Management System is a web-based application developed using PHP with the Laravel framework and MySQL for the second semester of the MCA program. This project is designed to manage and track attendance records for employees efficiently. It provides a comprehensive solution for recording, monitoring, and reporting attendance data, streamlining the attendance management process.",
      tech: "HTML5, CSS3, Javascript, PHP, Laravel, MySQL",
      github: "#",
    },
    {
      title: "Task Management System",
      description:
        "The Task Management System is a desktop application developed using Java Swing for the second semester of the MCA program. This Project aims to helping users efficiently organize and track their tasks and projects. This system provides a graphical user interface (GUI) for managing tasks, setting deadlines, and tracking progress. It serves as a practical tool for individuals or teams to enhance productivity and stay organized.",
      tech: "Java, Java Swing",
      github: "https://github.com/ramakrishnan-16/task-management-system",
    },
    {
      title: "Banking System using C",
      description:
        "The Banking System project is a foundational software developed during the first semester of the MCA program. Designed to manage basic banking operations, this project introduces students to core programming concepts and practical application development using C language.",
      tech: "C Programming",
      github: "https://github.com/ramakrishnan-16/banking-system",
    },
    {
      title: "Personality Prediction with CV analysis using Machine Learning",
      description:
        "The Personality Prediction using Machine Learning project is a main project of BCA curriculum. It aims to analyze and predict an individual's personality traits based on their behavior and responses. Utilizing advanced machine learning algorithms, the system processes various data inputs to identify patterns and determine personality types.",
      tech: "Python, Django, SQLite, HTML, CSS",
      github: "https://github.com/ramakrishnan-16/personality-prediction-with-cv-analysis",
    },
    {
      title: "Garage Management System",
      description:
        "The Garage Management System is my mini project for BCA curriculum. This system is designed to streamline and automate various operations in a garage, enhancing efficiency and management. Key features include vehicle management, service scheduling, inventory management, and billing. The system aims to provide a user-friendly interface, ensuring smooth and organized garage operations.",
      tech: "HTML5, CSS3, Javascript, PHP, MySQL",
      github: "#",
    },
  ];

  return (
    <section id="projects" className="py-4 bg-light">
      <div className="container">
        <div className="p-4 rounded-4">
          <h2 className="text-center fw-bold mb-3 text-black">
            Projects
          </h2>

          <div
            style={{
              maxHeight: "500px",
              overflowY: projects.length > 3 ? "auto" : "visible",
              scrollbarWidth: "thin",
              scrollbarColor: "#0d6efd #f1f1f1",
              paddingRight: "6px",
              paddingTop: "24px",
              paddingBottom: "24px",
            }}
          >
            <div className="row g-3">
              {projects.map((project, index) => (
                <div className="col-md-6 col-lg-4" key={index}>
                  <div
                    className="card h-100 border-0 rounded-4 overflow-hidden p-3 d-flex flex-column justify-content-between shadow"
                    style={{
                      backgroundColor: "#ffffff",
                      textAlign: "left",
                      transition:
                        "transform 0.3s ease, box-shadow 0.3s ease",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform =
                        "translateY(-6px)";
                      e.currentTarget.style.boxShadow =
                        "0 12px 24px rgba(0, 123, 255, 0.2)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow =
                        "0 4px 12px rgba(0,0,0,0.1)";
                    }}
                  >
                    <div className="flex-grow-1 d-flex flex-column">
                      <h6 className="fw-semibold mb-2 text-dark text-center">
                        {project.title}
                      </h6>

                      <p
                        className="text-secondary small mb-3 flex-grow-1"
                        style={{
                          textAlign: "justify",
                          lineHeight: "1.5",
                          minHeight: "110px",
                        }}
                      >
                        {project.description}
                      </p>

                      <p className="text-muted small mb-3 text-center mt-auto">
                        <strong>Tech Stack:</strong> {project.tech}
                      </p>
                    </div>

                    <div className="text-center">
                      <Button
                        variant="outline-primary"
                        size="sm"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-pill px-3 mt-auto"
                      >
                        View Project
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;