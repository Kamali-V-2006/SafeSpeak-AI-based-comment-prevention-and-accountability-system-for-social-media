import { useState } from "react";
import LoginForm from "../components/LoginForm";
import SignupForm from "../components/SignupForm";
import "../styles/auth.css";
import { Link } from "react-router-dom";

function Auth() {

  const [isLogin, setIsLogin] = useState(true);

  return (

    <div className="auth-container">

      <div className="auth-card">

        <h2>{isLogin ? "Login to SafeSpeak" : "Create Account"}</h2>

        {isLogin ? <LoginForm/> : <SignupForm/>}

        <p className="switch-text">
          {isLogin ? "Don't have an account?" : "Already have an account?"}

          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? " Sign Up" : " Login"}
          </span>
          

        </p>
        <Link to="/" className="back-home">
            ← Back to Home
        </Link>

      </div>

    </div>

  );
}

export default Auth;