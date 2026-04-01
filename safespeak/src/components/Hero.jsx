import "../styles/hero.css";
import { Link } from "react-router-dom";
function Hero() {
  return (
    <section className="hero">

      <div className="tag">
        AI-Powered Protection
      </div>

      <h1 className="hero-title">
        Real-Time Abuse Detection
        <br />
        <span>For Safer Communities</span>
      </h1>

      <p className="hero-desc">
        SafeSpeak prevents cyberbullying before it happens.
        Our intelligent system detects abusive language while
        you type, creating a safer social media experience
        for everyone.
      </p>
      <Link to="/auth">
        <button className="hero-btn">
           Join SafeSpeak Today
        </button>
      </Link>
      

    </section>
  );
}

export default Hero;