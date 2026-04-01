import "../styles/features.css";

import { 
FaBolt, 
FaExclamationTriangle, 
FaUserShield, 
FaHeart 
} from "react-icons/fa";

function Features() {
  return (
    <section className="features">

      <div className="feature-card">

        <FaBolt className="feature-icon"/>

        <h3>Real-Time Detection</h3>
        <p>
          Abusive words are detected instantly while typing,
          not after posting.
        </p>

      </div>

      <div className="feature-card">

        <FaExclamationTriangle className="feature-icon"/>

        <h3>Two-Step Warning</h3>
        <p>
          First warning with visual cues, second attempt
          triggers account action.
        </p>

      </div>

      <div className="feature-card">

        <FaUserShield className="feature-icon"/>

        <h3>Accountability System</h3>
        <p>
          Strike-based system with temporary restrictions
          for repeat offenders.
        </p>

      </div>

      <div className="feature-card">

        <FaHeart className="feature-icon"/>

        <h3>Healthy Community</h3>
        <p>
          Promotes positive interactions and reduces
          online toxicity.
        </p>

      </div>

    </section>
  );
}

export default Features;