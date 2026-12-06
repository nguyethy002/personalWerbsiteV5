import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import LoadingBar from "../globalComponents/LoadingBar";
import "../../styles/blogs/BlogPost.sass";

interface Post {
  _id: string;
  title: string;
  content: string;
  date: string;
}

const BlogPost: React.FC = () => {
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        if (!id) {
          throw new Error("Post ID is missing.");
        }

        console.log("Fetching post with ID:", id);
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/posts/${id}`, // ✅ Fixed here
          {
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
            },
          }
        );

        setPost(response.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching post:", err);
        if (axios.isAxiosError(err)) {
          if (err.response?.status === 404) {
            setError("Post not found");
          } else {
            setError(`Failed to connect to server: ${err.message}`);
          }
        } else {
          setError("An unexpected error occurred");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleBack = () => navigate("/blog");

  return (
    <div className="blog-post">
      <button className="blog-post-back" onClick={handleBack}>
        ← All posts
      </button>

      {loading && <LoadingBar />}

      {error && <p className="blog-post-error">{error}</p>}

      {!loading && post && (
        <article>
          <h1>{post.title}</h1>
          <p className="blog-post-date">
            {new Date(post.date).toLocaleDateString(undefined, {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <div className="blog-post-body">{post.content}</div>
        </article>
      )}
    </div>
  );
};

export default BlogPost;
