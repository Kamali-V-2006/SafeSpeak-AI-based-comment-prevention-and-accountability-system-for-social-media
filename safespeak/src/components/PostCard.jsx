import { FaHeart, FaComment } from "react-icons/fa";
import { useState } from "react";
import API from "../services/api";
import CommentBox from "./CommentBox.jsx";

function PostCard({ post, refreshPosts }) {

  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.like_count || 0);
  const [showComments, setShowComments] = useState(false);

  const handleLike = async () => {

    const user_id = localStorage.getItem("user_id");

    try {

      const res = await API.post(`/posts/${post.id}/like`, { user_id });

      setLiked(res.data.liked);
      setLikeCount(res.data.like_count);

    } catch (err) {
      console.log(err);
    }

  };

  return (

    <div className="post-card">

      {/* Post Header */}
      <div className="post-header">

        <img
          src={
            post.profile_image
              ? `http://localhost:5000${post.profile_image}`
              : "https://i.pravatar.cc/40"
          }
          alt="avatar"
          className="avatar"
        />

        <div className="post-user-info">
          <h4>{post.user_name}</h4>

          <span className="post-time">
            {new Date(post.created_at).toLocaleString()}
          </span>
        </div>

      </div>


      {/* Post Content */}
      <p className="post-text">{post.content}</p>


      {/* Post Media */}

      {post.file_name && post.file_type === "image" && (

        <img
          src={`http://localhost:5000/posts/uploads/${post.file_name}`}
          className="post-media"
          alt="post media"
        />

      )}

      {post.file_name && post.file_type === "video" && (

        <video
          controls
          src={`http://localhost:5000/posts/uploads/${post.file_name}`}
          className="post-media"
        ></video>

      )}

      {post.file_name && post.file_type === "document" && (

        <a
          href={`http://localhost:5000/posts/uploads/${post.file_name}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Download {post.file_name}
        </a>

      )}


      {/* Post Actions */}

      <div className="post-actions">

        <button
          className={liked ? "liked" : ""}
          onClick={handleLike}
        >
          <FaHeart /> {likeCount}
        </button>

        <button onClick={() => setShowComments(!showComments)}>
          <FaComment /> Comment
        </button>

      </div>


      {/* Comments */}

      {showComments && (
        <CommentBox postId={post.id} refreshPosts={refreshPosts} />
      )}

    </div>

  );

}

export default PostCard;