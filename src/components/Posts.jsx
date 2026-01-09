import { useState } from "react";

function Posts({posts}) {
  return (
    <div className="app-wrapper">
      <h1 className="app-title">Posts</h1>
      <div className="post-list">
        {posts.map((post) => (<PostItem key={post.id} post={post}/>))}
      </div>
    </div>
  );
}


function PostItem({post}) {
  const [likes,setLikesPost] = useState(post.likes)
  
  function handleDislikesPost() {
    if (likes <= 0) {
      return;
    } else {
      setLikesPost(likes - 1)
    }
    
  }

  return (
    <div className="post-item">
    <div className="post-header">
      <h2>{post.title}</h2>
      <div className="post-social-media-stats">
        <span className="stats-topic">Likes: </span>
        <span className="post-likes">{likes}</span>
      </div>
    </div>
    <p className="post-content">
      {post.content}
    </p>
    <div className="post-actions">
      <button className="like-button" onClick={() => setLikesPost(likes + 1)}>Like</button>
      <button className="dislike-button" onClick={handleDislikesPost}>Dislike</button>
    </div>
  </div>
  )
}

export default Posts;
