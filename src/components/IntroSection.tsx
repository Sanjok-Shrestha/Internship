import React from "react";

const IntroSection: React.FC = () => {
  const handleClick = (): void => {
    alert("Thank you for viewing my internship application!");
  };

  return (
    <section className="intro-section">
      <p className="intro-text">
        Hello, My name is <span className="highlight">Sanjok Shrestha</span> an
        enthusiastic web developer passionate about building modern, responsive,
        and interactive web applications using React.js and TypeScript.
      </p>

      <img
        src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80"
        alt="Web developer workspace"
        className="intro-image"
      />

      <button className="btn" onClick={handleClick}>
        Click Me
      </button>

      <p className="styled-text">
        “Every great developer you know started as a beginner who didn’t give up.”
      </p>
    </section>
  );
};

export default IntroSection;
