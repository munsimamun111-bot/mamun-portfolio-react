import { useEffect, useState } from "react";

const projects = [
  {
    name: "Advance E-commerce",
    type: "big",
    image: "ecommerce.webp",
    description: "An e-commerce website project I am currently building with HTML, CSS and JavaScript.",
    github: "https://github.com/munsimamun111-bot/advance-e-commerce",
    live: "https://munsimamun111-bot.github.io/advance-e-commerce/",
  },
  {
    name: "BMI Calculator",
    type: "small",
    image: "bmi.jpg",
    description: "A calculator that finds Body Mass Index from height and weight.",
    github: "https://github.com/munsimamun111-bot/bmi-calculator",
    live: "https://munsimamun111-bot.github.io/bmi-calculator/",
  },
  {
    name: "Random Quote Generator",
    type: "small",
    image: "quote.jpg",
    description: "A small project that shows a new quote on every click.",
    github: "https://github.com/munsimamun111-bot/random-quote-generator",
    live: "https://munsimamun111-bot.github.io/random-quote-generator/",
  },
  {
    name: "Image API",
    type: "small",
    image: "image-api.jpg",
    description: "A project that loads and shows photos using an API.",
    github: "https://github.com/munsimamun111-bot/image-api",
    live: "https://munsimamun111-bot.github.io/image-api/",
  },
  {
    name: "Background Colour Changer",
    type: "small",
    image: "",
    description: "A small JavaScript project that changes the page background colour.",
    github: "https://github.com/munsimamun111-bot/background-colour-changer",
    live: "https://munsimamun111-bot.github.io/background-colour-changer/",
  },
  {
    name: "Portfolio Website",
    type: "big",
    image: "portfolio.jpg",
    description: "My personal portfolio website built with React, with dark mode, project search and filters.",
     github: "https://github.com/munsimamun111-bot/mamun-portfolio-react",
    live: "#home",
  },
];

function App() {
  const [dark, setDark] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [copied, setCopied] = useState(false);
  const [role, setRole] = useState("");

  useEffect(() => {
    document.body.className = dark ? "dark" : "";
  }, [dark]);

  useEffect(() => {
    const roles = ["Aspiring Web Developer", "Front-End Developer", "React Learner"];
    let roleIndex = 0;
    let letterIndex = 0;
    let timer;

    function typeRole() {
      const current = roles[roleIndex];
      setRole(current.slice(0, letterIndex));
      letterIndex++;

      if (letterIndex > current.length) {
        letterIndex = 0;
        roleIndex = (roleIndex + 1) % roles.length;
        timer = setTimeout(typeRole, 1200);
      } else {
        timer = setTimeout(typeRole, 90);
      }
    }

    typeRole();
    return () => clearTimeout(timer);
  }, []);

  const visibleProjects = projects.filter((project) => {
    const matchSearch = project.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || project.type === filter;
    return matchSearch && matchFilter;
  });

  function copyEmail() {
    navigator.clipboard.writeText("munsimamun111@gmail.com");
    setCopied(true);
  }

  return (
    <>
      <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#experience">Experience</a>
        <a href="#contact">Contact</a>
        <button onClick={() => setDark(!dark)}>{dark ? "Light Mode" : "Dark Mode"}</button>
      </nav>

      <header id="home">
        <div>
          <p>Hello, I am</p>
          <h1>MD. Mamun Munsi</h1>
          <p>CSE Graduate | <span id="typing">{role}</span></p>
          <p>I build websites with HTML, CSS, JavaScript and React.</p>
          <p>Open to internship opportunities in Dhaka.</p>
          <a className="btn" href="#projects">View My Projects</a>
          <a className="btn outline" href="#contact">Contact Me</a>
          <div className="stats">
            <div><strong>6</strong><span>Projects</span></div>
            <div><strong>6</strong><span>Skills</span></div>
            <div><strong>2024</strong><span>CSE Graduate</span></div>
          </div>
        </div>
        <img src="mamun.jpg" alt="MD. Mamun Munsi" />
      </header>

      <main>
        <section id="about">
          <h2>About Me</h2>
          <img className="about-img" src="about.jpg" alt="Web development workspace" />
          <p>I am a CSE graduate from Daffodil International University. I am learning front-end development and building projects with HTML, CSS, JavaScript and React.My goal is to gradually grow into a full-stack developer by learning backend development as well.</p>
        </section>

        <section id="skills">
          <h2>My Skills</h2>
          <h3>Languages</h3>
          <ul><li>HTML</li><li>CSS</li><li>JavaScript</li></ul>
          <h3>Framework and Library</h3>
          <ul><li>React</li><li>Tailwind CSS</li></ul>
          <h3>Tools</h3>
          <ul><li>Git and GitHub</li></ul>
        </section>

        <section id="projects">
          <h2>My Projects</h2>
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <div className="filter-buttons">
            <button onClick={() => setFilter("all")}>All Projects</button>
            <button onClick={() => setFilter("big")}>Big Project</button>
            <button onClick={() => setFilter("small")}>Small Projects</button>
          </div>
          <ul id="projectList">
            {visibleProjects.map((project) => (
              <li key={project.name}>
                {project.image ? (
                  <img className="project-img" src={project.image} alt={project.name} />
                ) : (
                  <div className="project-img colour-box"></div>
                )}
                <a href={project.github} target="_blank" rel="noreferrer">{project.name}</a>
                <p>{project.description}</p>
                <p>Technologies: HTML, CSS, JavaScript</p>
                <a className="project-btn" href={project.github} target="_blank" rel="noreferrer">GitHub Code</a>
              </li>
            ))}
          </ul>
        </section>

        <section id="education">
          <h2>🎓 Education</h2>
          <img className="about-img" src="education.jpg" alt="education.jpg" />
          <p><strong>BSc in Computer Science and Engineering</strong></p>
          <p>Daffodil International University, 2024</p>
        </section>

        <section id="experience">
          <h2>💼 Experience</h2>
          <img className="about-img" src="experience.jpg" alt="experience.jpg" />
          <p><strong>Student Advisor, 10 Minute School Project</strong></p>
          <p>June 2026 - November 2026</p>
          <p>Supported students using the app and website.</p>
        </section>

        <section id="contact">
          <h2>✉️ Contact</h2>
          <img className="about-img" src="contact.jpg" alt="contact.jpg" />
          <p>Email: <a href="mailto:munsimamun111@gmail.com">munsimamun111@gmail.com</a></p>
          <button onClick={copyEmail}>{copied ? "Email Copied" : "Copy Email"}</button>
          <p>GitHub: <a href="https://github.com/munsimamun111-bot" target="_blank" rel="noreferrer">github.com/munsimamun111-bot</a></p>
          <p>LinkedIn: <a href="https://www.linkedin.com/in/mamun-munsi-5a44b9395/" target="_blank" rel="noreferrer">linkedin.com/in/mamun-munsi-5a44b9395</a></p>
          <p>Facebook: <a href="https://www.facebook.com/md.mamunmunshi.16/" target="_blank" rel="noreferrer">facebook.com/md.mamunmunshi.16</a></p>
        </section>

        <section id="goal">
          <h2>🎯 My Goal</h2>
          <img className="about-img" src="goal.jpg" alt="goal.jpg" />
          <p>I want to become a skilled web developer in Bangladesh. I am building my front-end skills step by step and gradually learning full-stack development through projects.</p>
          <p><strong>Currently learning:</strong> React and modern front-end development.</p>
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} MD. Mamun Munsi. All rights reserved.</p>
      </footer>

      <button id="topBtn" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Top</button>
    </>
  );
}

export default App;