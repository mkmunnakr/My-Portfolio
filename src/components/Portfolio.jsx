

import React from 'react';

const Portfolio = () => {
  return (
    <body>
      <header id="header">
        <h1><b>MUNNA</b> KUMAR</h1>
        <hr />
        SECOND YEAR COMPUTER SCIENCE AND ENGINEERING STUDENT
        <hr />
      </header>

      <main>
        <article id="mainLeft">
          
          <section>
            <h2>SKILL</h2>
            <p>HTML, CSS, GitHub, VS Code, Python, C....</p>
          </section>

          <section>
            <h2>EDUCATION</h2>
            <div className="edu-item">
              <h4>Bachelor of Technology (B.Tech) in Computer Science and Engineering</h4>
              <p>Bihar Engineering University, Patna</p>
              <p>2024 - Present</p>
              <p>CGPA: 8.5 / 10</p>
            </div>
          </section>
        </article>

        <article id="mainRight">
         

          <section>
            <h2>EXPERIENCE / PROJECTS</h2>

            <div>
              <h4>Portfolio Website</h4>
              <p>
                Designed and developed a responsive personal portfolio using HTML, CSS, and
                JavaScript to showcase skills and education.
              </p>
            </div>

            <div>
              <h4>Zapify X Aadi Foundation Internship Program</h4>
              <p>
                Completed a short-term online internship focusing on front-end development and UI
                design.
              </p>
            </div>
          </section>
        </article>
      </main>
    </body>
  );
};

export default Portfolio;