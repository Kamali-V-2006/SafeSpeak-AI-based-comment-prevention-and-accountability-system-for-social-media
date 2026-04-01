import { useState } from "react";
import API from "../services/api";

function PostCreator({ refreshPosts }) {
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);

  const handlePost = async () => {
    const user_id = localStorage.getItem("user_id");
    if (!user_id) return alert("Login first");

    const formData = new FormData();
    formData.append("user_id", user_id);
    formData.append("content", text);
    if (file) formData.append("file", file);

    try {
      await API.post("/posts/create_post", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setText("");
      setFile(null);
      refreshPosts(); // reload feed
    } catch (err) {
      console.error(err);
      alert("Error creating post");
    }
  };

  return (
    <div className="post-creator">
  <textarea
    placeholder="Share something..."
    value={text}
    onChange={(e) => setText(e.target.value)}
  />

  <div className="buttons-row">
    <label className="file-btn">
      {file ? file.name : "Choose File"}
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        hidden
      />
    </label>

    <button className="post-btn" onClick={handlePost}>
      Post
    </button>
  </div>
</div>
  );
}

export default PostCreator;