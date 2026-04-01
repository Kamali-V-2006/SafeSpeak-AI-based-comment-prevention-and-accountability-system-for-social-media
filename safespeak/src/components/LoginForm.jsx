import { useState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function LoginForm() {

const navigate = useNavigate();

const [formData,setFormData] = useState({
email:"",
password:""
});

const [error,setError] = useState("");

const handleChange = (e)=>{
setFormData({
...formData,
[e.target.name]:e.target.value
});
};

const handleSubmit = async (e)=>{
e.preventDefault();

if(!/^\S+@\S+\.\S+$/.test(formData.email)){
setError("Enter a valid email address");
return;
}

if(formData.password.length < 8){
setError("Password must be at least 8 characters");
return;
}

setError("");

try{

const res = await API.post("/login",{
email: formData.email,
password: formData.password
});

console.log(res.data);

alert("Login successful");

// ⭐ save user id
localStorage.setItem("user_id", res.data.user.id);

// ⭐ go to dashboard
navigate("/dashboard");

}catch(err){

setError("Invalid email or password");

}

};

return (

<form className="auth-form" onSubmit={handleSubmit}>

<div className="input-group">
<FaEnvelope className="input-icon"/>
<input
type="email"
name="email"
placeholder="Email"
onChange={handleChange}
required
/>
</div>

<div className="input-group">
<FaLock className="input-icon"/>
<input
type="password"
name="password"
placeholder="Password"
onChange={handleChange}
required
/>
</div>

{error && <p style={{color:"red"}}>{error}</p>}

<button className="auth-btn">
Login
</button>

</form>

);
}

export default LoginForm;