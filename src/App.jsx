import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/projects")
      .then((res) => {
        setProjects(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="container">
      <header className="hero">
        <h1>Priya Sharma</h1>
        <h3>B.Sc. Computer Science Student</h3>
        <p>
          Aspiring Full Stack Developer passionate about web development and
          software engineering.
        </p>

        <a href="#" className="btn">
          Download Resume
        </a>
      </header>

      <section>
        <h2>About Me</h2>
        <p>
          Hello! I am Priya Sharma, a second-year B.Sc. Computer Science
          student with a strong interest in web development and software
          engineering. I enjoy building user-friendly websites and learning new
          technologies. My goal is to become a full-stack developer and
          contribute to innovative software solutions.
        </p>
      </section>

      <section>
        <h2>Skills</h2>

        <div className="skills">
          <span>Python</span>
          <span>Java</span>
          <span>C Programming</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React.js</span>
          <span>Flask</span>
          <span>SQLite</span>
          <span>Git & GitHub</span>
        </div>
      </section>

      <section>
        <h2>Education</h2>

        <div className="card">
          <h3>B.Sc. Computer Science</h3>
          <p>ABC Arts and Science College</p>
          <p>2024 – 2027</p>
          <p>CGPA: 8.7 / 10</p>
        </div>

        <div className="card">
          <h3>Higher Secondary Education</h3>
          <p>Government Girls Higher Secondary School</p>
          <p>Completed in 2024 with 88%</p>
        </div>
      </section>

      <section>
        <h2>Projects</h2>

        <div className="card">
          <h3>Student Management System</h3>
          <p>
            A web application for managing student records, attendance and
            academic details using Flask and SQLite.
          </p>
        </div>

        <div className="card">
          <h3>Task Manager</h3>
          <p>
            A task management application that allows users to create, update
            and delete daily tasks efficiently.
          </p>
        </div>

        <div className="card">
          <h3>Weather Forecast App</h3>
          <p>
            A responsive web application that displays real-time weather
            information using external APIs.
          </p>
        </div>
      </section>

      <section>
        <h2>Projects From Database</h2>

        {projects.length === 0 ? (
          <div className="card">
            <p>No projects found.</p>
          </div>
        ) : (
          projects.map((project) => (
            <div key={project.id} className="card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          ))
        )}
      </section>

      <section>
        <h2>Achievements</h2>

        <ul>
          <li>Completed Python Programming Certification</li>
          <li>Participated in College Hackathon 2025</li>
          <li>Developed multiple academic projects using Flask and React</li>
          <li>Active member of the Computer Science Association</li>
        </ul>
      </section>

      <section>
        <h2>Career Objective</h2>

        <p>
          Seeking opportunities to enhance my technical skills in software
          development and gain practical experience through internships and
          collaborative projects. Passionate about learning emerging
          technologies and creating impactful applications.
        </p>
      </section>

      <section>
        <h2>Contact</h2>

        <div className="card">
          <p>
            <strong>Email:</strong> priyasharma.cs@example.com
          </p>

          <p>
            <strong>Phone:</strong> +91 98765 43210
          </p>

          <p>
            <strong>Location:</strong> Coimbatore, Tamil Nadu
          </p>
        </div>
      </section>
    </div>
  );
}

export default App;