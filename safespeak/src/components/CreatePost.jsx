import { useState } from "react";
import "../styles/createpost.css";

function CreatePost({ closeModal }) {

const [text,setText] = useState("");
const [image,setImage] = useState(null);
const [video,setVideo] = useState(null);
const [file,setFile] = useState(null);

return (

<div className="modal-overlay">

<div className="modal">

<h2>Create Post</h2>

<textarea
placeholder="What's on your mind?"
value={text}
onChange={(e)=>setText(e.target.value)}
/>

<div className="upload-section">

<label>
Upload Image
<input type="file" accept="image/*"
onChange={(e)=>setImage(e.target.files[0])}/>
</label>

<label>
Upload Video
<input type="file" accept="video/*"
onChange={(e)=>setVideo(e.target.files[0])}/>
</label>

<label>
Upload File
<input type="file"
onChange={(e)=>setFile(e.target.files[0])}/>
</label>

</div>

<div className="modal-buttons">

<button className="post-btn">Post</button>

<button className="cancel-btn"
onClick={closeModal}>
Cancel
</button>

</div>

</div>

</div>

);

}

export default CreatePost;