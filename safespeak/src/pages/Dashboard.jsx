import Topbar from "../components/Topbar.jsx";
import Sidebar from "../components/Sidebar.jsx";

import PostFeed from "../components/PostFeed.jsx";
import "../styles/dashboard.css";

function Dashboard(){

return(

<div className="dashboard">

<Topbar/>

<div className="dashboard-body">

<Sidebar/>

<div className="feed">


<PostFeed/>

</div>

</div>

</div>

);

}

export default Dashboard;