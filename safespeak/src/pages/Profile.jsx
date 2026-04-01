import { useEffect, useState } from "react";
import API from "../services/api.js";
import PostCard from "../components/PostCard.jsx";
import "../styles/profile.css";

function Profile(){

const [user,setUser] = useState(null);
const [editMode,setEditMode] = useState(false);
const [imageFile,setImageFile] = useState(null);

const [activeTab,setActiveTab] = useState("posts");
const [userPosts,setUserPosts] = useState([]);
const [userComments,setUserComments] = useState([]);
const [userLikes,setUserLikes] = useState([]);

const userId = localStorage.getItem("user_id");


useEffect(()=>{

if(!userId) return;

API.get(`/profile/${userId}`)
.then(res=>{
setUser(res.data);
})
.catch(err=>{
console.log(err);
});

API.get(`/profile/${userId}/posts`)
.then(res=>{
setUserPosts(res.data);
});

API.get(`/profile/${userId}/comments`)
.then(res=>{
setUserComments(res.data);
});

API.get(`/profile/${userId}/likes`)
.then(res=>{
setUserLikes(res.data);
});

},[userId]);


if(!user){
return <h2>Loading profile...</h2>;
}


const handleChange = (e)=>{
setUser({
...user,
[e.target.name]:e.target.value
});
};


const handleImageChange = (e)=>{
const file = e.target.files[0];

if(file){
setImageFile(file);

setUser({
...user,
profile_image: URL.createObjectURL(file)
});
}
};


const handleUpdate = async ()=>{

try{

const formData = new FormData();

formData.append("name",user.name);
formData.append("bio",user.bio);

if(imageFile){
formData.append("profile_image",imageFile);
}

await API.put(`/update_profile/${userId}`,formData,{
headers:{
"Content-Type":"multipart/form-data"
}
});

alert("Profile updated");

setEditMode(false);

}catch(err){
console.log(err);
}

};


return(

<div className="profile-page">

<div className="profile-header">

<img
src="https://images.unsplash.com/photo-1503264116251-35a269479413"
className="cover"
/>

<div className="profile-info">

<img
src={
user.profile_image
? `http://localhost:5000${user.profile_image}`
: "https://i.pravatar.cc/150"
}
className="profile-avatar"
/>

{editMode ? (
<input
type="file"
accept="image/*"
onChange={handleImageChange}
className="edit-input"
/>
) : null}

{editMode ? (
<input
name="name"
value={user.name}
onChange={handleChange}
className="edit-input"
placeholder="Enter your name"
/>
) : (
<h2>{user.name}</h2>
)}

{editMode ? (
<textarea
name="bio"
value={user.bio || ""}
onChange={handleChange}
className="edit-textarea"
placeholder="Write something about you..."
/>
) : (
<p className="bio">{user.bio || "No bio available"}</p>
)}

{editMode ? (

<button className="edit-btn" onClick={handleUpdate}>
Save
</button>

):( 

<button className="edit-btn" onClick={()=>setEditMode(true)}>
Edit Profile
</button>

)}

</div>

</div>


<div className="profile-stats">

<div>
<h3>{userPosts.length}</h3>
<span>Posts</span>
</div>

<div>
<h3>230</h3>
<span>Followers</span>
</div>

<div>
<h3>180</h3>
<span>Following</span>
</div>

<div className="strike-box">
<h3>{user.strike_count} / 3</h3>
<span>Strikes</span>
</div>

</div>


<div className="activity-section">

<div className="activity-tabs">

<button
className={activeTab==="posts"?"active-tab":""}
onClick={()=>setActiveTab("posts")}
>
Posts
</button>

<button
className={activeTab==="comments"?"active-tab":""}
onClick={()=>setActiveTab("comments")}
>
Comments
</button>

<button
className={activeTab==="likes"?"active-tab":""}
onClick={()=>setActiveTab("likes")}
>
Likes
</button>

</div>


<div className="activity-content">

{/* POSTS */}

{activeTab==="posts" && userPosts.map(post=>(
<PostCard key={post.id} post={post} />
))}


{/* COMMENTS */}

{activeTab==="comments" && userComments.map((c,i)=>{

const isYou = c.commenter_id === user.id;

return(

<div key={i} className="activity-card">

<div className="activity-header">

<img
src={c.commenter_image ? `http://localhost:5000${c.commenter_image}` : "/default-avatar.png"}
className="activity-avatar"
/>

<div>

<p className="activity-action">

<strong>{isYou ? "You" : c.commenter_name}</strong> commented on

<strong>
{" "}
{c.post_owner_id === user.id ? "your" : `${c.post_owner_name}'s`}
</strong>{" "}
post

</p>

<span className="activity-time">
  {c.created_at}  {/* now backend sends IST string directly */}
</span>

</div>

</div>

<p className="comment-text">
{c.comment}
</p>

<div className="comment-post-preview">

<p className="post-preview-text">
{c.post_content}
</p>

{c.file_name && c.file_type === "image" && (
<img
src={`http://localhost:5000/posts/uploads/${c.file_name}`}
className="post-media"
/>
)}

{c.file_name && c.file_type === "video" && (
<video
controls
src={`http://localhost:5000/posts/uploads/${c.file_name}`}
className="post-media"
/>
)}

</div>

</div>

)

})}



{/* LIKES */}

{activeTab==="likes" && userLikes.map((l,i)=>{

const isYou = l.liker_id === user.id;

return(

<div key={i} className="activity-card">

<div className="activity-header">

<img
src={l.liker_image ? `http://localhost:5000${l.liker_image}` : "/default-avatar.png"}
className="activity-avatar"
/>

<div>

<p className="activity-action">

<strong>{isYou ? "You" : l.liker_name}</strong> liked

<strong>
{" "}
{l.post_owner_id === user.id ? "your" : `${l.post_owner_name}'s`}
</strong>{" "}
post

</p>

<span>
    {l.liked_at}
</span>  {/* now backend sends IST string directly */}
</div>

</div>

<div className="comment-post-preview">

<p className="post-preview-text">
{l.post_content}
</p>

{l.file_name && l.file_type === "image" && (
<img
src={`http://localhost:5000/posts/uploads/${l.file_name}`}
className="post-media"
/>
)}

{l.file_name && l.file_type === "video" && (
<video
controls
src={`http://localhost:5000/posts/uploads/${l.file_name}`}
className="post-media"
/>
)}

</div>

</div>

)

})}

</div>

</div>

</div>

);

}

export default Profile;