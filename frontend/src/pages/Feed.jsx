import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Feed = () => {
  const [posts, setPosts] = useState([
    {
      _id: "1",
      image:
        "https://images.pexels.com/photos/2486168/pexels-photo-2486168.jpeg",
      caption: "beautiful scenery",
    },
  ]);

  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:3000/posts").then((res) => {
      setPosts(res.data.posts);
    });
  }, []);

  return (
    <section className="feed-section">
      <div className="feed-top-bar">
        <button
          className="create-post-btn"
          onClick={() => navigate("/create-post")}
        >
          + Create Post
        </button>
      </div>

      <h1 className="feed-title">Feed</h1>

      <div className="feed-container">
        {posts.map((post) => (
          <div className="feed-card" key={post._id}>
            <img src={post.image} alt="post" className="feed-image" />
            <p className="feed-caption">{post.caption}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Feed;
