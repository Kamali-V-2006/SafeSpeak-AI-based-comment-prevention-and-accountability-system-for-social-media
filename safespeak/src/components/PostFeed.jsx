import { useEffect, useState } from "react";
import API from "../services/api";
import PostCard from "./PostCard.jsx";
import PostCreator from "./PostCreator.jsx";

function PostFeed() {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    try {
      const res = await API.get("/posts");
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div>
      <PostCreator refreshPosts={fetchPosts} />
      {posts.map((post) => (
        <PostCard key={post.id} post={post} refreshPosts={fetchPosts} />
      ))}
    </div>
  );
}

export default PostFeed;