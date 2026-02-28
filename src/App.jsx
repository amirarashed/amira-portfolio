import { useState } from "react";
import "./App.css";
import profile from "./assets/profile.jpg";

function App() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");

  const handleAsk = () => {
    const q = question.toLowerCase();

    if (q.includes("who")) {
      setResponse(
        "Amira Rashed is a senior Computer Science student at Kean University passionate about AI, hardware programming, and video game systems."
      );
    } else if (q.includes("skills")) {
      setResponse(
        "Amira's skills include Java, Python, React, Node.js, JavaScript, HTML, CSS, SQL, OOP, UML, and hardware-level programming."
      );
    } else if (q.includes("hardware")) {
      setResponse(
        "Amira enjoys low-level system design and understanding how software interacts directly with hardware."
      );
    } else if (q.includes("games")) {
      setResponse(
        "Video games inspired Amira's interest in graphics, interactive systems, and performance optimization."
      );
    } else {
      setResponse(
        "Ask about Amira's AI interests, gaming passion, or hardware programming!"
      );
    }
  };

  return (
    <div className="app">

      {/* HERO SECTION */}
      <section className="hero">

        <div className="hero-text">
          <h1>Amira Rashed 👩‍💻</h1>
          <h2>Senior Computer Science Student at Kean University</h2>
          <p>
            Passionate about artificial intelligence, video game systems,
            and hardware programming. I enjoy understanding technology
            from low-level hardware to full-stack applications.
          </p>
        </div>

        <div className="hero-image">
          <img src={profile} alt="Amira Rashed" />
        </div>

      </section>

      {/* ABOUT */}
      <section className="section">
        <h2>About Me</h2>
        <p>
          My interest in video games sparked my curiosity about graphics,
          system design, and performance. I enjoy exploring AI-driven systems
          while also diving into hardware-level programming concepts.
        </p>
      </section>

      {/* SKILLS */}
      <section className="section">
        <h2>Technical Skills</h2>
        <p>
          Java • Python • React • Node.js • JavaScript • HTML • CSS • SQL • OOP • UML • Hardware Programming
        </p>
      </section>

      {/* CONTACT */}
      <section className="section">
        <h2>Contact</h2>
        <p>Email: rasheda@kean.edu</p>
        <button onClick={() => navigator.clipboard.writeText("rasheda@kean.edu")}>
          Copy Email
        </button>
      </section>

      {/* AI ASSISTANT */}
      <section className="section">
        <h2>AI Assistant 🤖</h2>

        <div className="ai-box">
          <input
            type="text"
            placeholder="Ask something..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <button onClick={handleAsk}>Ask</button>
        </div>

        {response && (
          <div className="ai-response">
            {response}
          </div>
        )}
      </section>

    </div>
  );
}

export default App;