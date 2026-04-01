import { useState, useEffect } from "react";
import { FaUser, FaEnvelope, FaPhone, FaLock } from "react-icons/fa";
import API from "../services/api";   // ⭐ backend connection
import { useNavigate } from "react-router-dom";

function SignupForm() {
const navigate = useNavigate();
const [formData,setFormData] = useState({
fullName:"",
username:"",
email:"",
phone:"",
password:"",
confirmPassword:""
});

const [error,setError] = useState("");
const [showOTP,setShowOTP] = useState(false);
const [otp,setOtp] = useState(["","","","","",""]);
const [timer,setTimer] = useState(60);

const handleChange = (e)=>{
setFormData({
...formData,
[e.target.name]:e.target.value
});
};

const handleSubmit = async (e)=>{   // ⭐ async added
e.preventDefault();

if(formData.fullName.length < 3){
setError("Full name must be at least 3 characters");
return;
}

if(!/^\S+@\S+\.\S+$/.test(formData.email)){
setError("Enter valid email");
return;
}

if(!/^\d{10}$/.test(formData.phone)){
setError("Phone must be 10 digits");
return;
}

if(formData.password.length < 8){
setError("Password must be at least 8 characters");
return;
}

if(formData.password !== formData.confirmPassword){
setError("Passwords do not match");
return;
}

setError("");

try{

const res = await API.post("/send_otp",{
name: formData.fullName,
username: formData.username,
email: formData.email,
phone: formData.phone,
password: formData.password
});

alert("OTP sent to your email. Please verify.");
setShowOTP(true);
setTimer(60);

console.log(res.data);

}catch(err){

setError("Registration failed. Try again.");

}

};

const handleOtpChange = (value, index) => {

if(!/^[0-9]?$/.test(value)) return;

let newOtp = [...otp];
newOtp[index] = value;
setOtp(newOtp);

const inputs = document.querySelectorAll(".otp-inputs input");

if(value && index < inputs.length-1){
inputs[index+1].focus();
}

if(!value && index > 0){
inputs[index-1].focus();
}

};

const verifyOtp = async ()=>{

try{

const finalOtp = otp.join("");

await API.post("/verify_otp",{
email: formData.email,
otp: finalOtp
});

setError("Registration successful! Click login below to login.");

setTimeout(() => {
  navigate("/login");
}, 1000);

}catch(err){

setError("Invalid or expired OTP");

}

};
useEffect(()=>{

if(showOTP && timer>0){

const interval = setInterval(()=>{
setTimer(prev => prev-1);
},1000);

return ()=> clearInterval(interval);

}

},[showOTP,timer]);

return (

<form className="auth-form" onSubmit={handleSubmit}>

<div className="input-group">
<FaUser className="input-icon"/>
<input
type="text"
name="fullName"
placeholder="Full Name"
onChange={handleChange}
required
/>
</div>

<div className="input-group">
<FaUser className="input-icon"/>
<input
type="text"
name="username"
placeholder="Username"
onChange={handleChange}
required
/>
</div>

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
<FaPhone className="input-icon"/>
<input
type="tel"
name="phone"
placeholder="Phone Number"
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

<div className="input-group">
<FaLock className="input-icon"/>
<input
type="password"
name="confirmPassword"
placeholder="Confirm Password"
onChange={handleChange}
required
/>
</div>

{showOTP && (

<div className="otp-container">

  <div className="otp-card">
    <h2>Email Verification</h2>
    <p>Enter the 6-digit code sent to your email</p>

    <div className="otp-inputs">
        <input maxLength="1" onChange={(e)=>handleOtpChange(e.target.value,0)} />
        <input maxLength="1" onChange={(e)=>handleOtpChange(e.target.value,1)} />
        <input maxLength="1" onChange={(e)=>handleOtpChange(e.target.value,2)} />
        <input maxLength="1" onChange={(e)=>handleOtpChange(e.target.value,3)} />
        <input maxLength="1" onChange={(e)=>handleOtpChange(e.target.value,4)} />
        <input maxLength="1" onChange={(e)=>handleOtpChange(e.target.value,5)} />
    </div>

    <button type="button" className="verify-btn" onClick={verifyOtp}>
        Verify OTP
    </button>

    <p className="resend">
        {timer > 0 ? `Resend OTP in ${timer}s` : "You can resend OTP"}
    </p>

  </div>

</div>
)}

{error && <p style={{color:"red"}}>{error}</p>}

<button className="auth-btn" disabled={showOTP}>
Send OTP
</button>

</form>

);
}

export default SignupForm;