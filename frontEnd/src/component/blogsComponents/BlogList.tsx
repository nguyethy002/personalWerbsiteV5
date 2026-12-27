import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../styles/blogs/BlogList.sass";
import { Link } from "react-router-dom";
import { adminHeaders } from "./admin";
import { PICTURE } from "./picture";
import LoadingBar from "../globalComponents/LoadingBar";

interface Post {
  _id: string;
  title: string;
  content: string;
  date: string;
}

const BlogList: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ Only show delete if running on localhost
  const isAdmin = window.location.hostname === "localhost";

  useEffect(() => {
    setLoading(true);
    axios
      .get(`${import.meta.env.VITE_API_URL}/posts`)
      .then((response) => {
        setPosts(response.data);
      })
      .catch((error) => console.error("Error fetching posts", error))
      .finally(() => setLoading(false));
  }, []);

  const deletePost = async (id: string) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/posts/${id}`, { headers: adminHeaders() });
      setPosts(posts.filter((post) => post._id !== id));
    } catch (error) {
      console.error("Error deleting post", error);
      alert("Error deleting post");
    }
  };

  return (
    <div className="blog-container">
      <span className="page-kicker">Journal</span>
      <h1>Blog</h1>

      {loading ? (
        <LoadingBar />
      ) : (
        <ul className="blog-list">
          {[...posts]
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .map((post) => (
            <li key={post._id} className="blog-card">
              <Link to={`/blog/${post._id}`}>
                <h3>{post.title}</h3>
                <p className="blog-excerpt">{post.content.replace(new RegExp(PICTURE, "gm"), "").replace(/\s+/g, " ").trim()}</p>
                <div className="blog-meta">
                  <span>
                    {new Date(post.date).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                  <span>Read more →</span>
                </div>
              </Link>
              {isAdmin && (
                <button
                  className="blog-delete"
                  onClick={() => {
                    if (window.confirm(`Delete "${post.title}"? This also removes it from the live site.`)) {
                      deletePost(post._id);
                    }
                  }}
                >
                  Delete
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default BlogList;
