import miolg from "./images/mio-lg.png";
import mioMobile from "./images/mio-mobile.png";
import github from "./images/github.svg";
import battleshipCover from "./images/battleship-cover.png";
import openNew from "./images/open-in-new.svg";
import library from "./images/library.png";
import weather from "./images/weather.png";
import ticTacToe from "./images/Tic-Tac-Toe.png";
import restaurant from "./images/restaurant.png";
import todo from "./images/todo.avif";
import workplaceDesktop from "./images/workplace-desktop.png";
import workplace from "./images/workplace.png";

const loadAbout = () => {
  const container = document.querySelector("#container");

  container.innerHTML = `
<section id="about" class="about">
        <div class="container hero-content">
          <div class="hero-text">
            <div class="section-title">
              <h2>About Me</h2>
            </div>
            <h1>Hi, I'm MI Okoro</h1>
            <p>
              Full Stack Developer specializing in building exceptional web
              applications with clean code and modern technologies. Passionate
              about creating intuitive user experiences.
            </p>
            <div class="social-links">
              <a
                href="https://github.com/Okoro91"
                class="social-link"
                target="_blank"
                aria-label="GitHub"
              >
                <i class="devicon-github-original"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/mi-okoro/"
                class="social-link"
                target="_blank"
                aria-label="LinkedIn"
              >
                <i class="devicon-linkedin-plain"></i>
              </a>
              <a
                href="https://x.com/home"
                class="social-link"
                target="_blank"
                aria-label="X (formerly Twitter)"
              >
                <i class="devicon-twitter-original"></i>
              </a>
            </div>
          </div>
          <div class="hero-image">
            <div class="spinning-ring"></div>
            <div class="image-wrapper top-wrapper">
              <!-- Using picture tag for responsive images -->
              <picture>
                <source
                  media="(min-width: 769px)"
                  srcset="${miolg}"
                />
                <source
                  media="(max-width: 768px)"
                  srcset="${mioMobile}"
                />
                <img src="${miolg}" alt="MI Okoro Portrait" />
              </picture>
            </div>
            <!-- Floating elements around the image -->
            <div class="floating-element f1"><i class="fas fa-code"></i></div>
            <div class="floating-element f2">
              <i class="fas fa-laptop-code"></i>
            </div>
            <div class="floating-element f3"><i class="fas fa-rocket"></i></div>
            <div class="floating-element f4"><i class="fas fa-cogs"></i></div>
          </div>
        </div>
      </section>

      <!-- Projects Section -->
      <section id="projects" class="projects">
        <div class="container">
          <div class="section-title">
            <h2>My Projects</h2>
          </div>
          <div class="projects-grid">
            <!-- Project 1 -->
            <div class="project-card">
              <div class="project-image">
                <img
                  src="${battleshipCover}"
                  alt="Battleship Game"
                />
              </div>
              <div class="project-info">
                <div class="project-top">
                  <h3>Battleship Game</h3>
                  <div class="project-links">
                    <a
                      href="https://github.com/Okoro91/battleship"
                      class="project-link code"
                      target="_blank"
                      ><img src="${github}" alt="github"
                    /></a>
                    <a
                      href="https://okoro91.github.io/battleship/"
                      class="project-link live"
                      target="_blank"
                      ><img src="${openNew}" alt="open live"
                    /></a>
                  </div>
                </div>
                <p>
                  A classic battleship game built with JavaScript using
                  Test-Driven Development principles. Features drag & drop ship
                  placement and intelligent computer AI.
                </p>
              </div>
            </div>

            <!-- Project 2 -->
            <div class="project-card">
              <div class="project-image">
                <img src="${library}" alt="Library Project" />
              </div>
              <div class="project-info">
                <div class="project-top">
                  <h3>Library Management</h3>
                  <div class="project-links">
                    <a
                      href="https://github.com/Okoro91/library_project"
                      class="project-link code"
                      target="_blank"
                      ><img src="${github}" alt="github"
                    /></a>
                    <a
                      href="https://mi-library.netlify.app/"
                      class="project-link live"
                      target="_blank"
                      ><img src="${openNew}" alt="open live"
                    /></a>
                  </div>
                </div>

                <p>
                  A digital library management system for tracking books, their
                  read status, and user ratings. Built with HTML, CSS, and
                  JavaScript.
                </p>
              </div>
            </div>

            <!-- Project 3 -->
            <div class="project-card">
              <div class="project-image">
                <img src="${weather}" alt="Weather App" />
              </div>
              <div class="project-info">
                <div class="project-top">
                  <h3>Weather App</h3>
                  <div class="project-links">
                    <a
                      href="https://github.com/Okoro91/weather-app"
                      class="project-link code"
                      target="_blank"
                      ><img src="${github}" alt="github"
                    /></a>
                    <a
                      href="https://okoro91.github.io/weather-app/"
                      class="project-link live"
                      target="_blank"
                      ><img src="${openNew}" alt="open live"
                    /></a>
                  </div>
                </div>

                <p>
                  A weather application that fetches real-time weather data from
                  an API. Features location-based weather, temperature units
                  toggle, and a 5-day forecast.
                </p>
              </div>
            </div>

            <!-- Project 4 -->
            <div class="project-card">
              <div class="project-image">
                <img src="${ticTacToe}" alt="Tic Tac Toe Game" />
              </div>
              <div class="project-info">
                <div class="project-top">
                  <h3>Tic Tac Toe</h3>
                  <div class="project-links">
                    <a
                      href="https://github.com/Okoro91/Tic-Tac-Toe-game"
                      class="project-link code"
                      target="_blank"
                      ><img src="${github}" alt="github"
                    /></a>
                    <a
                      href="https://mio-tic-tac-toe.netlify.app/"
                      class="project-link live"
                      target="_blank"
                      ><img src="${openNew}" alt="open live"
                    /></a>
                  </div>
                </div>

                <p>
                  An interactive Tic Tac Toe game with two-player mode and AI
                  opponent. Features win detection, score tracking, and
                  responsive design.
                </p>
              </div>
            </div>

            <!-- Project 5 -->
            <div class="project-card">
              <div class="project-image">
                <img src="${restaurant}" alt="Restaurant Page" />
              </div>
              <div class="project-info">
                <div class="project-top">
                  <h3>Restaurant Page</h3>
                  <div class="project-links">
                    <a
                      href="https://github.com/Okoro91/restaurant-page"
                      class="project-link code"
                      target="_blank"
                      ><img src="${github}" alt="github"
                    /></a>
                    <a
                      href="https://okoro91.github.io/restaurant-page/"
                      class="project-link live"
                      target="_blank"
                      ><img src="${openNew}" alt="open live"
                    /></a>
                  </div>
                </div>

                <p>
                  A fully responsive restaurant website with dynamic content
                  loading, menu filtering, and reservation system. Built with
                  JavaScript and Webpack.
                </p>
              </div>
            </div>

            <!-- Project 6 -->
            <div class="project-card">
              <div class="project-image">
                <img src="${todo}" alt="To-Do App" />
              </div>
              <div class="project-info">
                <div class="project-top">
                  <h3>DoIt App</h3>
                  <div class="project-links">
                    <a
                      href="https://github.com/Okoro91/doit-app"
                      class="project-link code"
                      target="_blank"
                      ><img src="${github}" alt="github"
                    /></a>
                    <a
                      href="https://okoro91.github.io/doit-app/"
                      class="project-link live"
                      target="_blank"
                      ><img src="${openNew}" alt="open live"
                    /></a>
                  </div>
                </div>

                <p>
                  A productivity app for managing tasks with features like
                  priority levels, due dates, project categorization, and
                  localStorage persistence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Contact Section -->
      <section id="contact" class="contact">
        <div class="container">
          <div class="section-title">
            <h2>Get In Touch</h2>
          </div>
          <div class="contact-details">
            <div class="contact-info">
              <div class="contact-item">
                <i class="fas fa-phone"></i>
                <span>+234 812 327 2914</span>
              </div>
              <div class="contact-item">
                <i class="fas fa-envelope"></i>
                <span>mi.fracri91@gmail.com</span>
              </div>
              <div class="contact-item">
                <i class="fas fa-map-marker-alt"></i>
                <span>Gbaga, Ikorodu, Lagos, Nigeria</span>
              </div>
              <div class="social-links">
                <a
                  href="https://github.com/Okoro91"
                  class="social-link"
                  target="_blank"
                  aria-label="GitHub"
                >
                  <i class="devicon-github-original"></i>
                </a>
                <a
                  href="https://www.linkedin.com/in/mi-okoro/"
                  class="social-link"
                  target="_blank"
                  aria-label="LinkedIn"
                >
                  <i class="devicon-linkedin-plain"></i>
                </a>
                <a
                  href="https://x.com/home"
                  class="social-link"
                  target="_blank"
                  aria-label="X (formerly Twitter)"
                >
                  <i class="devicon-twitter-original"></i>
                </a>
              </div>
            </div>
            <div class="contact-img">
              <div class="image-wrapper contact-wrapper">
                <picture>
                  <source
                    media="(min-width: 769px)"
                    srcset="${workplaceDesktop}"
                  />
                  <source
                    media="(max-width: 768px)"
                    srcset"${workplace}"
                  />
                  <img
                    src="${workplaceDesktop}"
                    alt="MI Okoro Portrait"
                  />
                </picture>
              </div>
              <p>
                I'm always open to discussing new opportunities, interesting
                projects, or just chatting about technology. Feel free to reach
                out.
              </p>
              <a href="mailto:mi.fracri91@gmail.com" class="btn"
                >Send Me an Email</a
              >
            </div>
          </div>
        </div>
      </section>
    </main>
`;
};
export default loadAbout;
