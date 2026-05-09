import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

function Home() {
  return (
    <div className="hero">
      <div className="hero-text">
        <h1>
          Simple Multi-Page <br />
          React Website
        </h1>

        <h4>By: Dishiela Ingrid M. Camunag</h4>
        <h4>BSIT-2A</h4>


        <div className="buttons">
          <button className="primary-btn">
            Explore
          </button>

          <button className="secondary-btn">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="top-page">
      <h1>About</h1>

      <p>
        Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
        Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
        when an unknown printer took a galley of type and scrambled it to make a type specimen book. 
      </p>

      <p>
        It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. 
        The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, 
        content here', making it look like readable English.
      </p>
    </div>
  );
}

function Contact() {
  return (
    <div className="top-page">
      <h1>Contact</h1>

      <p>Email: samplewebsite@gmail.com</p>
      <p>Phone: +63 906 123 1597</p>
      <p>Address: Quezon City, Manila, Philippines</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div>

        <nav className="navbar">
          <h2 className="logo">ITPS205 FINALS HANDS-ON QUIZ #3</h2>

          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;