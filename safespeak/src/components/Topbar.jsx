import { FaShieldAlt, FaSearch } from "react-icons/fa";
import { useEffect, useState } from "react";
import API from "../services/api";
import logo from '../assets/logo4.png';

function Topbar(){

const [profile,setProfile] = useState({});

useEffect(()=>{

const user_id = localStorage.getItem("user_id");

API.get(`/profile/${user_id}`)
.then(res=>{
setProfile(res.data);
});

},[]);

return(

<div className="topbar">

<div className="brand">



<div className="logo">
        <img src={logo} alt="SafeSpeak Logo" className="logo-image" />
        SafeSpeak
</div>

</div>

<div className="search-box">
<FaSearch/>
<input placeholder="Search posts, users, topics"/>
</div>

<div className="profile-mini">

<img
src={
profile.profile_image
? `http://localhost:5000${profile.profile_image}`
: "https://i.pravatar.cc/40"
}
alt="profile"
/>

</div>

</div>

);

}

export default Topbar;