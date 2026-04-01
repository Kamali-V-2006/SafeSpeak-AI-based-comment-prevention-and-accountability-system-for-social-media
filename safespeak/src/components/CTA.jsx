import "../styles/cta.css";
import { Link } from "react-router-dom";
function CTA() {
  return (
    <section className="cta">

      <h2>Ready to Experience Safer Social Media?</h2>

      <p>
        Join thousands of users creating a positive
        online community.
      </p>
      <Link to='/auth'>
         <button>Create Free Account</button>
      </Link>
     

    </section>
  );
}

export default CTA;