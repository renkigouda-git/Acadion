import Navbar from "../components/Navbar";

import "./Home.css";

function Home() {

  return (
    <div className="home-page">

      <Navbar />

      <div className="hero-section">

        <div className="hero-content">

          <h1>
            Welcome To Acadion
          </h1>

          <p>
            Smart Academic Management Platform
          </p>

        </div>

      </div>

    </div>
  );
}

export default Home;