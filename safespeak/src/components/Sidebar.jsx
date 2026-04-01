import { Link } from "react-router-dom";
import { FaHome, FaUserCircle, FaBell, FaSignOutAlt } from "react-icons/fa";

function Sidebar(){
return(

<div className="sidebar">

<Link to="/" className="menu-item">
<FaHome className="menu-icon"/>
<span>Home</span>
</Link>

<Link to="/profile" className="menu-item">
<FaUserCircle className="menu-icon"/>
<span>Profile</span>
</Link>

<Link to="/notifications" className="menu-item">
<FaBell className="menu-icon"/>
<span>Notifications</span>
</Link>

<Link to="/" className="menu-item logout">
<FaSignOutAlt className="menu-icon"/>
<span>Logout</span>
</Link>

</div>

)
}

export default Sidebar