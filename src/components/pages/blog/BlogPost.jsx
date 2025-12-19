// BlogPost.jsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const BlogPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Fetch post data based on ID
  const post = getPostById(id);
  
  if (!post) {
    return <div>Post not found</div>;
  }
  
  return (
    <div className="blog-post-page">
      <button onClick={() => navigate('/blog')}>
        ← Back to Blog
      </button>
      
      <h1>{post.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: post.fullContent }} />
      
      {/* Add comments section, related posts, etc. */}
    </div>
  );
};

export default BlogPost;