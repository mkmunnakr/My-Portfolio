
import React, { useEffect } from "react";
import Typed from "typed.js";

export default function Home() {
  useEffect(() => {
    // Typed.js setup
    const typed = new Typed("#element", {
      strings: [
        "Web Developer",
        "Web Designer",
        "Video Editor",
        "Graphic Designer",
      ],
      typeSpeed: 50,
      backSpeed: 40,
      backDelay: 1000,
      loop: true,
      showCursor: true,
      cursorChar: "|",
      smartBackspace: true,
    });

    // Cleanup when component unmounts
    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <main>
      <section className="firstSection">
        <div className="leftSection">
          Hi, My name is <span className="purple">Munna</span>
          <div>and I am a passionate</div>
          {/* Element to contain animated typing */}
          <span id="element"></span>
        </div>

        <div className="rightSection">
          <img src="https://www.creativeitinstitute.com/images/course/course_1663052056.jpg" alt="Web Development" />
        </div>
      </section>
      
    </main>
  );
}