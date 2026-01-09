import { useState } from "react";
import { postData } from "../raw-data/post-data";

function Posts() {
  const [posts, setPosts] = useState(postData);

  const updateLikes = (dataId, amount) => {
    setPosts((prevData) =>
      prevData.map((item) =>
        item.id === dataId
          ? { ...item, likes: Math.max(0, item.likes + amount) }
          : item
      )
    );
  };
  return (
    <div className="app-wrapper">
      <h1 className="app-title">Posts</h1>
      {posts.map((post) => {
        return (
          <div className="post-list" key={post.id}>
            <div className="post-item">
              <div className="post-header">
                <h2>
                  {post.title} #{post.id}
                </h2>
                <div className="post-social-media-stats">
                  <span className="stats-topic">Likes: </span>
                  <span className="post-likes">{post.likes}</span>
                </div>
              </div>
              <p className="post-content">{post.content}</p>
              <div className="post-actions">
                <button
                  className="like-button"
                  onClick={() => updateLikes(post.id, 1)}
                >
                  Like
                </button>
                <button
                  className="dislike-button"
                  onClick={() => updateLikes(post.id, -1)}
                >
                  Dislike
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Posts;
