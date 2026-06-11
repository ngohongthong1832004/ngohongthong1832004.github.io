import { useState, useEffect } from 'react';
import avatar from '../../assets/thong.jpg';
import './home.css';

const Home = () => {
    const [activeRole, setActiveRole] = useState('data');
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 300);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="home">
            <header className="header">
                <div className="custom-container">
                    <div className="header-content">
                        <img src={avatar} alt="Ngô Hồng Thông" className="header-image" />
                        <div className="header-info">
                            <h1>Ngô Hồng Thông</h1>
                            <div className="role-switcher">
                                <button
                                    className={`role-btn ${activeRole === 'data' ? 'active' : ''}`}
                                    onClick={() => setActiveRole('data')}
                                >
                                    Data Engineer
                                </button>
                                <button
                                    className={`role-btn ${activeRole === 'software' ? 'active' : ''}`}
                                    onClick={() => setActiveRole('software')}
                                >
                                    AI Engineer
                                </button>
                            </div>
                            <div className="cv-download">
                                <a
                                    href={activeRole === 'data' ? '/NgoHongThong_0526_DE.pdf' : '/NgoHongThong_0526_AI.pdf'}
                                    download
                                    className="download-btn"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z" />
                                        <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3z" />
                                    </svg>
                                    Download {activeRole === 'data' ? 'Data Engineer' : 'AI Engineer'} CV
                                </a>
                            </div>
                            <div className="social-links">
                                <a href="tel:+84345223056" aria-label="Phone">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z" />
                                    </svg>
                                </a>
                                <a href="mailto:thonghongngo2004@gmail.com" aria-label="Email">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414.05 3.555ZM0 4.697v7.104l5.803-3.558L0 4.697ZM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586l-1.239-.757Zm3.436-.586L16 11.801V4.697l-5.803 3.546Z" />
                                    </svg>
                                </a>
                                <a href="https://www.linkedin.com/in/ngo-thong-222138246" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />
                                    </svg>
                                </a>
                                <a href="https://github.com/ngohongthong1832004" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                                    </svg>
                                </a>
                                <a href="https://ngohongthong.studio/" target="_blank" rel="noopener noreferrer" aria-label="Portfolio">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm7.5-6.923c-.67.204-1.335.82-1.887 1.855A7.97 7.97 0 0 0 5.145 4H7.5V1.077zM4.09 4a9.267 9.267 0 0 1 .64-1.539 6.7 6.7 0 0 1 .597-.933A7.025 7.025 0 0 0 2.255 4H4.09zm-.582 3.5c.03-.877.138-1.718.312-2.5H1.674a6.958 6.958 0 0 0-.656 2.5h2.49zM4.847 5a12.5 12.5 0 0 0-.338 2.5H7.5V5H4.847zM8.5 5v2.5H11.153a12.5 12.5 0 0 0-.338-2.5H8.5zM4.51 8.5a12.5 12.5 0 0 0 .337 2.5H7.5V8.5H4.51zm3.99 0V11h2.653a12.5 12.5 0 0 0 .337-2.5H8.5zM5.145 12c.138.386.295.744.468 1.068.552 1.035 1.218 1.65 1.887 1.855V12H5.145zm.182 2.472a6.696 6.696 0 0 1-.597-.933A9.268 9.268 0 0 1 4.09 12H2.255a7.024 7.024 0 0 0 3.072 2.472zM3.82 11a13.652 13.652 0 0 1-.312-2.5h-2.49c.062.89.291 1.733.656 2.5H3.82zm6.853 3.423c.67-.204 1.335-.82 1.887-1.855.173-.324.33-.682.468-1.068H11.5v2.923zM11.82 11c.174.782.282 1.623.312 2.5h2.49a6.958 6.958 0 0 0-.656-2.5H11.82zm-1.5-3.5c-.03.877-.138 1.718-.312 2.5h2.49c.365-.767.594-1.61.656-2.5h-2.834zM11.653 5a12.5 12.5 0 0 0 .338 2.5H14.5V5h-2.847zM13.745 4a7.024 7.024 0 0 0-3.072-2.472c.218.284.418.598.597.933A9.268 9.268 0 0 1 11.91 4h1.835zM8.5 1.077V4H6.145a7.97 7.97 0 0 1 1.468-1.068c.552-1.035 1.218-1.65 1.887-1.855zM5.5 4v2.5H3.153a12.5 12.5 0 0 1 .338-2.5H5.5z" />
                                    </svg>
                                </a>
                            </div>
                            <div className="about-info">
                                <p className="location">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
                                    </svg>
                                    Ho Chi Minh City, Vietnam
                                </p>
                                <p className="education">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.877a.5.5 0 0 0 .78 0c.633-.79 1.814-1.019 3.222-.877 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.809 8.985.936 8 1.783z" />
                                    </svg>
                                    Industrial University of Ho Chi Minh City (IUH) — Data Science (3.4/4.0) · TOEIC: 705
                                </p>
                                <p className="statement">
                                    Data Engineer and AI Engineer focused on building scalable data pipelines, real-time streaming systems, and AI-powered analytics solutions. Experienced in Kafka, Spark, and CDC architectures, with hands-on production experience handling 30TB+ enterprise data workloads.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="custom-container">
                {/* Experience Section */}
                <section className="experience-section skills-section">
                    <h2 className="experience-title">Experience</h2>
                    <div className="experience-grid">
                        <div className="experience-card">
                            <div className="experience-info">
                                <h3>
                                    DSAI Data Engineering
                                    <span className="company">Viettel Digital Talent</span>
                                    <span className="date">May 2026 – Now</span>
                                </h3>
                                <ul className="experience-highlights">
                                    <li>Selected for the Viettel Digital Talent program, a competitive technology talent development program organized by Viettel.</li>
                                    <li>Participating in intensive training and practical projects focused on AI, data engineering, backend systems, and large-scale digital transformation solutions.</li>
                                    <li>Working on real-world technology problems related to data processing, system design, and enterprise-level software development.</li>
                                    <li>Improving technical skills in machine learning, data pipelines, APIs, databases, and scalable backend architecture.</li>
                                    <li>Collaborating with mentors and participants to develop innovative solutions for Viettel's digital ecosystem.</li>
                                </ul>
                            </div>
                        </div>

                        <div className="experience-card">
                            <div className="experience-info">
                                <h3>
                                    {activeRole === 'data' ? 'Data Engineer' : 'AI Engineer'}
                                    <span className="company">Bluebolt Software</span>
                                    <span className="date">Dec 2024 – Now</span>
                                </h3>
                                <ul className="experience-highlights">
                                    <li>Developing and maintaining a large-scale data mapping system for the CRM THACO AUTO platform.</li>
                                    <li>Optimizing data pipelines and ETL workflows to process and manage over 30TB of enterprise data, improving performance and scalability for internal analytics and reporting.</li>
                                    <li>Collaborating with the data engineering team to enhance data models and ensure consistent schema mapping across PostgreSQL, Kafka, and Redis environments.</li>
                                    <li>Collecting data from multiple sources, including web scraping and API integration.</li>
                                    <li>Designing and optimizing APIs to improve website functionality, enhance data retrieval speed, and boost backend performance.</li>
                                    <li>Integrating tools like Kafka to build a scalable data collection and processing system.</li>
                                </ul>
                            </div>
                        </div>

                        <div className="experience-card">
                            <div className="experience-info">
                                <h3>
                                    {activeRole === 'data' ? 'Software Engineer' : 'AI Integration Engineer'}
                                    <span className="company">IX-Health</span>
                                    <span className="date">Mar 2024 – Nov 2024</span>
                                </h3>
                                <ul className="experience-highlights">
                                    {activeRole === 'data' ? (
                                        <>
                                            <li>Developing and optimizing the user interface for a fitness studio application and landing page.</li>
                                            <li>Collaborating on integrating AI models to enhance personalized user experiences.</li>
                                            <li>Contributing to the overall performance optimization and user experience, making the product more engaging and effective for end-users.</li>
                                            <li>Focused on building user-friendly features and ensuring compatibility across different platforms and devices.</li>
                                        </>
                                    ) : (
                                        <>
                                            <li>Integrated AI-powered features into a fitness studio platform to enhance personalized user experiences and engagement.</li>
                                            <li>Collaborated with backend and AI teams to connect LLM and AI services into production-ready web applications.</li>
                                            <li>Developed and optimized frontend interfaces for AI-driven workflows, ensuring responsive and user-friendly interactions.</li>
                                            <li>Improved system performance and cross-platform compatibility for AI-assisted features across web and mobile devices.</li>
                                        </>
                                    )}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Skills Section */}
                <section className="skills-section">
                    <h2>Technical Skills</h2>
                    <div className="skills-grid">
                        {activeRole === 'data' ? (
                            <>
                                <div className="skill-category">
                                    <h3>System</h3>
                                    <ul className="skill-list">
                                        <li>Docker</li>
                                        <li>PySpark</li>
                                        <li>Apache Airflow</li>
                                        <li>Apache Kafka</li>
                                        <li>MinIO</li>
                                        <li>Hive</li>
                                        <li>Trino</li>
                                        <li>ClickHouse</li>
                                    </ul>
                                </div>
                                <div className="skill-category">
                                    <h3>Databases</h3>
                                    <ul className="skill-list">
                                        <li>ClickHouse</li>
                                        <li>PostgreSQL</li>
                                        <li>MySQL</li>
                                        <li>MongoDB</li>
                                        <li>SQLite</li>
                                        <li>Hive</li>
                                    </ul>
                                </div>
                                <div className="skill-category">
                                    <h3>Frameworks / Libraries</h3>
                                    <ul className="skill-list">
                                        <li>Django</li>
                                        <li>FastAPI</li>
                                        <li>Express</li>
                                        <li>ReactJs</li>
                                        <li>Selenium</li>
                                        <li>BeautifulSoup</li>
                                        <li>HuggingFace</li>
                                    </ul>
                                </div>
                                <div className="skill-category">
                                    <h3>AI / ML</h3>
                                    <ul className="skill-list">
                                        <li>Computer Vision</li>
                                        <li>RAG</li>
                                        <li>LangGraph</li>
                                        <li>LLM Integration</li>
                                    </ul>
                                </div>
                                <div className="skill-category">
                                    <h3>Technologies</h3>
                                    <ul className="skill-list">
                                        <li>TensorFlow.js</li>
                                        <li>Firebase</li>
                                        <li>Cloudflare</li>
                                        <li>Socket.io</li>
                                        <li>Redux</li>
                                        <li>Axios</li>
                                        <li>Tailwind CSS</li>
                                        <li>Bootstrap</li>
                                        <li>Sass</li>
                                    </ul>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="skill-category">
                                    <h3>AI / ML</h3>
                                    <ul className="skill-list">
                                        <li>Computer Vision</li>
                                        <li>RAG</li>
                                        <li>LangGraph</li>
                                        <li>LLM Integration</li>
                                        <li>HuggingFace</li>
                                    </ul>
                                </div>
                                <div className="skill-category">
                                    <h3>Data & Streaming</h3>
                                    <ul className="skill-list">
                                        <li>Apache Kafka</li>
                                        <li>PySpark</li>
                                        <li>Apache Airflow</li>
                                        <li>ETL Pipelines</li>
                                        <li>Trino</li>
                                        <li>MinIO</li>
                                    </ul>
                                </div>
                                <div className="skill-category">
                                    <h3>Backend</h3>
                                    <ul className="skill-list">
                                        <li>FastAPI</li>
                                        <li>Django</li>
                                        <li>Express.js</li>
                                        <li>REST APIs</li>
                                    </ul>
                                </div>
                                <div className="skill-category">
                                    <h3>Databases</h3>
                                    <ul className="skill-list">
                                        <li>PostgreSQL</li>
                                        <li>ClickHouse</li>
                                        <li>MySQL</li>
                                        <li>MongoDB</li>
                                        <li>SQLite</li>
                                        <li>Hive</li>
                                    </ul>
                                </div>
                                <div className="skill-category">
                                    <h3>Frontend & DevOps</h3>
                                    <ul className="skill-list">
                                        <li>ReactJS</li>
                                        <li>Redux</li>
                                        <li>TensorFlow.js</li>
                                        <li>Tailwind CSS</li>
                                        <li>Docker</li>
                                        <li>Linux / Nginx</li>
                                        <li>Ngrok</li>
                                    </ul>
                                </div>
                            </>
                        )}
                    </div>
                </section>

                {/* Projects Section */}
                <section className="projects-section">
                    <h2>Featured Projects</h2>
                    <div className="projects-grid">
                        {activeRole === 'data' ? (
                            <>
                                <div className="project-card">
                                    <div className="project-info">
                                        <h3>
                                            L2S & L2SC — Low-Code Data Workflow Platform
                                            <a href="https://github.com/ngohongthong1832004" target="_blank" rel="noopener noreferrer">GitHub</a>
                                        </h3>
                                        <ul className="project-highlights">
                                            <li>Designed and built an end-to-end low-code ETL/ELT platform with a visual DAG-based pipeline builder (React Flow), enabling users to compose data workflows via drag-and-drop without writing code.</li>
                                            <li>Architected a plugin-based execution engine with 20+ plugin categories covering data sources, transforms, databases (PostgreSQL, MongoDB), file I/O, integrations, scheduling, RAG, and ML/DL ops — extensible to new connectors via a unified interface.</li>
                                            <li>Implemented a distributed cluster runtime (worker discovery, dispatcher, registry, lifecycle) for parallel job execution across multiple nodes, plus a cron-based scheduler for recurring pipelines.</li>
                                            <li>Built L2SC — a community hub for publishing, versioning, and pulling reusable workflow templates across teams (Docker Hub-style for data pipelines).</li>
                                            <li>Productionized full self-hosted deployment with Docker Compose, Alembic migrations, JWT auth, credential vault, and rate limiting.</li>
                                            <li>Role: Founder / Data & Backend Engineer — sole architect for backend, orchestration layer, and plugin SDK.</li>
                                        </ul>
                                        <div className="project-tools">
                                            <h4>Tools Used:</h4>
                                            <div className="tools-list">
                                                <span className="tool-tag">FastAPI</span>
                                                <span className="tool-tag">SQLAlchemy</span>
                                                <span className="tool-tag">Alembic</span>
                                                <span className="tool-tag">PostgreSQL</span>
                                                <span className="tool-tag">MongoDB</span>
                                                <span className="tool-tag">Pandas</span>
                                                <span className="tool-tag">PyArrow</span>
                                                <span className="tool-tag">React Flow</span>
                                                <span className="tool-tag">Zustand</span>
                                                <span className="tool-tag">Docker Compose</span>
                                                <span className="tool-tag">Pydantic</span>
                                                <span className="tool-tag">JWT</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="project-card">
                                    <div className="project-info">
                                        <h3>
                                            Golf Analysis Platform — DATATHON 2025
                                            <a href="https://github.com/ngohongthong1832004/Golf-Analysis-Platform" target="_blank" rel="noopener noreferrer">GitHub</a>
                                        </h3>
                                        <ul className="project-highlights">
                                            <li>Developed a real-time and offline golf swing analysis system integrating computer vision and AI models for technique evaluation and feedback.</li>
                                            <li>Implemented live camera processing with YOLO-based golf club detection and MediaPipe Pose skeleton tracking, optimized for high-FPS rendering and mirror feedback mode.</li>
                                            <li>Built an offline video analysis pipeline combining object detection, pose landmark extraction, and ViVit-based action classification to evaluate swing quality and camera view (back/side).</li>
                                            <li>Designed a scoring framework (0–10 scale with performance bands) and persisted full analysis results and session history in PostgreSQL.</li>
                                            <li>Integrated an AI voice assistant with speech-to-text, GPT-based coaching responses, and text-to-speech output for interactive golf technique guidance and personalized training suggestions.</li>
                                            <li>Role: AI / Computer Vision Engineer</li>
                                        </ul>
                                        <div className="project-tools">
                                            <h4>Tools Used:</h4>
                                            <div className="tools-list">
                                                <span className="tool-tag">YOLO</span>
                                                <span className="tool-tag">MediaPipe Pose</span>
                                                <span className="tool-tag">ViVit</span>
                                                <span className="tool-tag">OpenAI API</span>
                                                <span className="tool-tag">Text-to-Speech</span>
                                                <span className="tool-tag">Speech-to-Text</span>
                                                <span className="tool-tag">PostgreSQL</span>
                                                <span className="tool-tag">OpenCV</span>
                                                <span className="tool-tag">Python</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="project-card">
                                    <div className="project-info">
                                        <h3>
                                            CDC Pipeline — PostgreSQL → Kafka → ClickHouse
                                            <a href="https://github.com/ngohongthong1832004/CDC-Postgres-Kafka-ClickHouse" target="_blank" rel="noopener noreferrer">GitHub</a>
                                        </h3>
                                        <ul className="project-highlights">
                                            <li>Built a real-time Change Data Capture (CDC) pipeline streaming row-level changes from PostgreSQL into a ClickHouse data mart via Kafka.</li>
                                            <li>Used Debezium-style CDC connectors to capture inserts/updates/deletes with low latency and guaranteed ordering.</li>
                                            <li>Modeled the target data mart in ClickHouse for fast analytical queries and incremental merges.</li>
                                            <li>Role: Data Engineer</li>
                                        </ul>
                                        <div className="project-tools">
                                            <h4>Tools Used:</h4>
                                            <div className="tools-list">
                                                <span className="tool-tag">PostgreSQL</span>
                                                <span className="tool-tag">Kafka</span>
                                                <span className="tool-tag">CDC / Debezium</span>
                                                <span className="tool-tag">ClickHouse</span>
                                                <span className="tool-tag">Docker</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="project-card">
                                    <div className="project-info">
                                        <h3>
                                            Streaming Pipeline — Kafka → Spark → Amazon Redshift
                                            <a href="https://github.com/ngohongthong1832004/streaming-kafka-spark-redshift" target="_blank" rel="noopener noreferrer">GitHub</a>
                                        </h3>
                                        <ul className="project-highlights">
                                            <li>Designed a streaming data pipeline ingesting events through Kafka, transforming with Spark Structured Streaming, and loading into Amazon Redshift.</li>
                                            <li>Implemented scalable stream processing for near real-time analytics on a cloud data warehouse.</li>
                                            <li>Optimized Redshift load patterns for downstream BI and reporting workloads.</li>
                                            <li>Role: Data Engineer</li>
                                        </ul>
                                        <div className="project-tools">
                                            <h4>Tools Used:</h4>
                                            <div className="tools-list">
                                                <span className="tool-tag">Apache Kafka</span>
                                                <span className="tool-tag">PySpark</span>
                                                <span className="tool-tag">Amazon Redshift</span>
                                                <span className="tool-tag">AWS</span>
                                                <span className="tool-tag">Docker</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="project-card">
                                    <div className="project-info">
                                        <h3>
                                            Lakehouse ELT — MinIO + Spark + ClickHouse on Airflow
                                            <a href="https://github.com/ngohongthong1832004/minio-spark-clickhouse" target="_blank" rel="noopener noreferrer">GitHub</a>
                                        </h3>
                                        <ul className="project-highlights">
                                            <li>Built an ELT lakehouse pipeline orchestrated by Apache Airflow, using MinIO as object storage and Spark for distributed transformation.</li>
                                            <li>Landed curated data into ClickHouse for high-performance analytical querying.</li>
                                            <li>Authored DAGs to schedule and monitor multi-stage extract, load, and transform jobs.</li>
                                            <li>Role: Data Engineer</li>
                                        </ul>
                                        <div className="project-tools">
                                            <h4>Tools Used:</h4>
                                            <div className="tools-list">
                                                <span className="tool-tag">Apache Airflow</span>
                                                <span className="tool-tag">MinIO</span>
                                                <span className="tool-tag">PySpark</span>
                                                <span className="tool-tag">ClickHouse</span>
                                                <span className="tool-tag">Docker</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="project-card">
                                    <div className="project-info">
                                        <h3>
                                            Social Media Sentiment Pipeline
                                            <a href="https://github.com/ngohongthong1832004/Social-Media-Sentiment-Pipeline" target="_blank" rel="noopener noreferrer">GitHub</a>
                                        </h3>
                                        <ul className="project-highlights">
                                            <li>Built a semi-streaming pipeline that ingests social media data and predicts sentiment in near real time using an ML model.</li>
                                            <li>Combined batch and streaming processing to balance throughput and latency for continuous inference.</li>
                                            <li>Integrated a sentiment classification model into the processing flow for live analytics.</li>
                                            <li>Role: Data Engineer</li>
                                        </ul>
                                        <div className="project-tools">
                                            <h4>Tools Used:</h4>
                                            <div className="tools-list">
                                                <span className="tool-tag">Apache Kafka</span>
                                                <span className="tool-tag">PySpark</span>
                                                <span className="tool-tag">Python</span>
                                                <span className="tool-tag">NLP / Sentiment Model</span>
                                                <span className="tool-tag">Docker</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="project-card">
                                    <div className="project-info">
                                        <h3>
                                            CI/CD & Monitoring Platform
                                            <a href="http://pines.studio:9090" target="_blank" rel="noopener noreferrer">Live</a>
                                            <a href="https://github.com/ngohongthong1832004/CICD-gitlab-githubAction-Ubuntu" target="_blank" rel="noopener noreferrer">GitHub</a>
                                        </h3>
                                        <ul className="project-highlights">
                                            <li>Set up end-to-end CI/CD using GitHub Actions and GitLab Runner on self-hosted Ubuntu servers.</li>
                                            <li>Deployed Prometheus-based monitoring with automated email alerting for service health and infrastructure metrics.</li>
                                            <li>Automated build, test, and deployment workflows to streamline delivery and reduce downtime.</li>
                                            <li>Role: DevOps / Data Engineer</li>
                                        </ul>
                                        <div className="project-tools">
                                            <h4>Tools Used:</h4>
                                            <div className="tools-list">
                                                <span className="tool-tag">GitHub Actions</span>
                                                <span className="tool-tag">GitLab Runner</span>
                                                <span className="tool-tag">Prometheus</span>
                                                <span className="tool-tag">Ubuntu / Linux</span>
                                                <span className="tool-tag">Docker</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="project-card">
                                    <div className="project-info">
                                        <h3>
                                            Coffee Agent — AI-powered Coffee Disease Analysis System
                                            <a href="https://github.com/ngohongthong1832004" target="_blank" rel="noopener noreferrer">GitHub</a>
                                        </h3>
                                        <ul className="project-highlights">
                                            <li>Designed an end-to-end AI system for coffee leaf disease detection and farmer advisory.</li>
                                            <li>Built a DINOv2 ViT-L/14-based classifier with K-fold ensemble and multi-scale test-time augmentation, achieving 97.88% held-out test accuracy.</li>
                                            <li>Improved prediction robustness across varying scales and image orientations through ensemble averaging and test-time augmentation.</li>
                                            <li>Implemented a real-time detection API that supports image upload, GPS context, and audio-guided recommendations.</li>
                                            <li>Integrated agentic reasoning with weather data, retrieval-augmented knowledge base search, and web search fallback to generate explainable treatment advice.</li>
                                            <li>Role: AI / Machine Learning Engineer</li>
                                        </ul>
                                        <div className="project-tools">
                                            <h4>Tools Used:</h4>
                                            <div className="tools-list">
                                                <span className="tool-tag">DINOv2</span>
                                                <span className="tool-tag">PyTorch</span>
                                                <span className="tool-tag">FastAPI</span>
                                                <span className="tool-tag">PostgreSQL</span>
                                                <span className="tool-tag">SQLAlchemy</span>
                                                <span className="tool-tag">Gemini API</span>
                                                <span className="tool-tag">OpenRouter</span>
                                                <span className="tool-tag">gTTS</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="project-card">
                                    <div className="project-info">
                                        <h3>
                                            Golf Analysis Platform — DATATHON 2025
                                            <a href="https://github.com/ngohongthong1832004/Golf-Analysis-Platform" target="_blank" rel="noopener noreferrer">GitHub</a>
                                        </h3>
                                        <ul className="project-highlights">
                                            <li>Designed end-to-end real-time inference pipeline from video ingestion to scoring API deployment.</li>
                                            <li>Implemented YOLO-based golf club detection and MediaPipe Pose tracking, achieving 25–30 FPS real-time inference on webcam streams.</li>
                                            <li>Built offline video analysis pipeline using ViVit action recognition, reaching 90%+ swing classification accuracy on curated dataset.</li>
                                            <li>Processed and analyzed 50K+ video frames across multiple camera views (back/side) for robust model evaluation.</li>
                                            <li>Designed a 0–10 scoring framework with performance bands and persisted full session analytics in PostgreSQL.</li>
                                            <li>Integrated AI voice assistant (STT → GPT → TTS) with average response latency under 2.0s for interactive coaching feedback.</li>
                                            <li>Role: AI / Computer Vision Engineer</li>
                                        </ul>
                                        <div className="project-tools">
                                            <h4>Tools Used:</h4>
                                            <div className="tools-list">
                                                <span className="tool-tag">YOLO</span>
                                                <span className="tool-tag">MediaPipe Pose</span>
                                                <span className="tool-tag">ViVit</span>
                                                <span className="tool-tag">OpenAI API</span>
                                                <span className="tool-tag">Text-to-Speech</span>
                                                <span className="tool-tag">Speech-to-Text</span>
                                                <span className="tool-tag">OpenCV</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="project-card">
                                    <div className="project-info">
                                        <h3>
                                            Financial Chat Agent — LangGraph RAG + Text-to-SQL
                                            <a href="https://chatbot-finacial-langgraph.vercel.app" target="_blank" rel="noopener noreferrer">Live</a>
                                            <a href="https://github.com/ngohongthong1832004/chatbot-finacial-langgraph" target="_blank" rel="noopener noreferrer">GitHub</a>
                                        </h3>
                                        <ul className="project-highlights">
                                            <li>Built a multi-agent financial chatbot using LangGraph to orchestrate retrieval-augmented generation (RAG) and natural-language-to-SQL query generation.</li>
                                            <li>Designed an agentic workflow that routes user questions to document retrieval or database querying, then synthesizes grounded answers.</li>
                                            <li>Implemented automatic SQL generation against a financial database for analytical questions, with results fed back into the LLM for explanation.</li>
                                            <li>Published as part of YSC-2025 research on intelligent multi-agent financial information systems.</li>
                                            <li>Role: AI Engineer</li>
                                        </ul>
                                        <div className="project-tools">
                                            <h4>Tools Used:</h4>
                                            <div className="tools-list">
                                                <span className="tool-tag">LangGraph</span>
                                                <span className="tool-tag">RAG</span>
                                                <span className="tool-tag">Text-to-SQL</span>
                                                <span className="tool-tag">LLM Integration</span>
                                                <span className="tool-tag">FastAPI</span>
                                                <span className="tool-tag">Vercel</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="project-card">
                                    <div className="project-info">
                                        <h3>
                                            Breast Cancer Detection — Deep Learning Research
                                            <a href="https://www.kaggle.com/code/bappine/dataset-ddms-breast-cancer-ung-th-dz" target="_blank" rel="noopener noreferrer">Kaggle</a>
                                        </h3>
                                        <ul className="project-highlights">
                                            <li>Researched and trained deep learning models on the DDSM mammography dataset for breast cancer detection.</li>
                                            <li>Experimented with pretrained CNN architectures and transfer learning to classify malignant vs. benign cases.</li>
                                            <li>Evaluated model performance with medical-imaging-appropriate metrics and published the notebook on Kaggle.</li>
                                            <li>Role: Machine Learning Engineer / Researcher</li>
                                        </ul>
                                        <div className="project-tools">
                                            <h4>Tools Used:</h4>
                                            <div className="tools-list">
                                                <span className="tool-tag">PyTorch</span>
                                                <span className="tool-tag">Transfer Learning</span>
                                                <span className="tool-tag">Computer Vision</span>
                                                <span className="tool-tag">DDSM Dataset</span>
                                                <span className="tool-tag">Kaggle</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </section>

                {/* Publications Section */}
                <section className="publications-section">
                    <h2>Publications</h2>
                    <div className="publications-grid">
                        <div className="publication-card">
                            <div className="publication-info">
                                <h3>
                                    YSC-2025
                                    <span className="publication-title">Intelligent multi-Agent financial Information System based on LangGraph</span>
                                </h3>
                            </div>
                        </div>
                        <div className="publication-card">
                            <div className="publication-info">
                                <h3>
                                    YSC-2024
                                    <span className="publication-title">Building curriculum management software for Industrial University of Ho Chi Minh City</span>
                                </h3>
                            </div>
                        </div>
                        <div className="publication-card">
                            <div className="publication-info">
                                <h3>
                                    SRW-2024
                                    <span className="publication-title">Xây dựng các thuật toán tối ưu dựa vào quần thể cho bài toán phân công lịch giảng dạy</span>
                                </h3>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Awards Section */}
                <section className="scholarship-section">
                    <h2>Awards</h2>
                    <div className="awards-grid">
                        <div className="scholarship-card">
                            <div className="scholarship-info">
                                <h3>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M8 0l1.669.864 1.858.282.842 1.68 1.337 1.32L13.4 6l.306 1.854-1.337 1.32-.842 1.68-1.858.282L8 12l-1.669-.864-1.858-.282-.842-1.68-1.337-1.32L2.6 6l-.306-1.854 1.337-1.32.842-1.68L6.331.864 8 0z" />
                                        <path d="M4 11.794V16l4-1 4 1v-4.206l-2.018.306L8 13.126 6.018 12.1 4 11.794z" />
                                    </svg>
                                    Semi-finalist (Top 30) — InnoGreenLife Startup Idea
                                </h3>
                                <p>AI-driven solution · InnoGreenLife 2026</p>
                            </div>
                        </div>
                        <div className="scholarship-card">
                            <div className="scholarship-info">
                                <h3>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M8 0l1.669.864 1.858.282.842 1.68 1.337 1.32L13.4 6l.306 1.854-1.337 1.32-.842 1.68-1.858.282L8 12l-1.669-.864-1.858-.282-.842-1.68-1.337-1.32L2.6 6l-.306-1.854 1.337-1.32.842-1.68L6.331.864 8 0z" />
                                        <path d="M4 11.794V16l4-1 4 1v-4.206l-2.018.306L8 13.126 6.018 12.1 4 11.794z" />
                                    </svg>
                                    Second Prize — Problem-Based Learning 2025
                                </h3>
                                <p>Mentor / Team Leader · PBL IUH 2025</p>
                            </div>
                        </div>
                        <div className="scholarship-card">
                            <div className="scholarship-info">
                                <h3>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M8 0l1.669.864 1.858.282.842 1.68 1.337 1.32L13.4 6l.306 1.854-1.337 1.32-.842 1.68-1.858.282L8 12l-1.669-.864-1.858-.282-.842-1.68-1.337-1.32L2.6 6l-.306-1.854 1.337-1.32.842-1.68L6.331.864 8 0z" />
                                        <path d="M4 11.794V16l4-1 4 1v-4.206l-2.018.306L8 13.126 6.018 12.1 4 11.794z" />
                                    </svg>
                                    Consolation Prize — Datathon 2025
                                </h3>
                                <p>Golf Swing AI Analysis System · VN-Datathon 2025</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <button
                className={`scroll-top-btn ${showScrollTop ? 'show' : ''}`}
                onClick={scrollToTop}
                aria-label="Scroll to top"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16" style={{ transform: 'rotate(180deg)' }}>
                    <path fillRule="evenodd" d="M8 4a.5.5 0 0 1 .5.5v5.793l2.146-2.147a.5.5 0 0 1 .708.708l-3 3a.5.5 0 0 1-.708 0l-3-3a.5.5 0 1 1 .708-.708L7.5 10.293V4.5A.5.5 0 0 1 8 4z" />
                </svg>
            </button>
        </div>
    );
};

export default Home;
