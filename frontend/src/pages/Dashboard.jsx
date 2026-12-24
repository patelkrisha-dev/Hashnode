
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  PenSquare,
  Globe,
  FileEdit,
  UserRound,
  Trash2,
  ExternalLink,
  Plus,
  CalendarDays
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import API from "../api/axios";

function Dashboard() {
  const { user, token } = useAuth();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // GET ALL POSTS CREATED BY LOGGED-IN USER
  const getMyPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/posts/my-posts", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      // Backend returns { posts: [...] }
      setPosts(
        Array.isArray(response.data.posts)
          ? response.data.posts
          : []
      );

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to load your blogs."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      getMyPosts();
    } else {
      setPosts([]);
      setLoading(false);
    }
  }, [token]);

  // DELETE BLOG
  const deletePost = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/posts/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setPosts((previousPosts) =>
        previousPosts.filter((post) => post._id !== id)
      );

      setMessage("Blog deleted successfully!");
      setError("");

      setTimeout(() => setMessage(""), 3000);

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to delete blog."
      );
    }
  };

  // CALCULATE BLOG STATISTICS
  const publishedPosts = posts.filter(
    (post) => post.status === "published"
  );

  const draftPosts = posts.filter(
    (post) => post.status === "draft"
  );

  if (loading) {
    return (
      <div className="dashboard-loading">
        <h2>Loading your dashboard...</h2>
      </div>
    );
  }

  return (
    <div className="dashboard-container">

      {/* WELCOME SECTION */}
      <div className="dashboard-welcome">
        <div>
          <p className="dashboard-eyebrow">
            YOUR WRITING SPACE
          </p>

          <h1>
            Welcome back, {user?.name || "Developer"}!
          </h1>

          <p>
            Manage your articles, share your ideas,
            and grow your developer community.
          </p>
        </div>

        <Link
          to="/editor/new"
          className="dashboard-create-button"
        >
          <Plus size={19} />
          Write a Blog
        </Link>
      </div>

      {/* SUCCESS AND ERROR MESSAGES */}
      {error && (
        <div className="dashboard-error">
          {error}
        </div>
      )}

      {message && (
        <div className="dashboard-success">
          {message}
        </div>
      )}

      {/* BLOG STATISTICS */}
      <div className="dashboard-stats">

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon">
            <FileText size={23} />
          </div>

          <p>Total Blogs</p>
          <h2>{posts.length}</h2>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon published-icon">
            <Globe size={23} />
          </div>

          <p>Published</p>
          <h2>{publishedPosts.length}</h2>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon draft-icon">
            <FileEdit size={23} />
          </div>

          <p>Drafts</p>
          <h2>{draftPosts.length}</h2>
        </div>

      </div>

      {/* MY ARTICLES HEADING */}
      <div className="dashboard-section-heading">
        <div>
          <h2>My Articles</h2>
          <p>
            Manage all your published blogs and drafts.
          </p>
        </div>

        <Link
          to="/editor/new"
          className="dashboard-secondary-button"
        >
          <PenSquare size={17} />
          New Article
        </Link>
      </div>

      {/* BLOG LIST */}
      {posts.length === 0 ? (

        <div className="dashboard-empty">
          <div className="dashboard-empty-icon">
            <FileText size={35} />
          </div>

          <h2>Your writing journey starts here!</h2>

          <p>
            You haven't written any blogs yet.
            Create your first article and share your knowledge.
          </p>

          <Link
            to="/editor/new"
            className="dashboard-create-button"
          >
            <Plus size={18} />
            Write Your First Blog
          </Link>
        </div>

      ) : (

        <div className="dashboard-posts">

          {posts.map((post) => (

            <div
              className="dashboard-post-card"
              key={post._id}
            >

              {post.coverImage && (
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="dashboard-post-image"
                />
              )}

              <div className="dashboard-post-content">

                <div className="dashboard-post-top">

                  <span
                    className={`dashboard-status ${
                      post.status === "published"
                        ? "status-published"
                        : "status-draft"
                    }`}
                  >
                    {post.status}
                  </span>

                  <span className="dashboard-post-date">
                    <CalendarDays size={14} />
                    {new Date(post.createdAt).toLocaleDateString()}
                  </span>

                </div>

                <h3>{post.title}</h3>

                <div className="dashboard-post-tags">
                  {post.tags?.map((tag, index) => (
                    <span key={`${tag}-${index}`}>
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="dashboard-post-actions">

                  <Link to={`/editor/${post._id}`}>
                    <PenSquare size={16} />
                    Edit
                  </Link>

                  {post.status === "published" && (
                    <Link to={`/post/${post.slug}`}>
                      <ExternalLink size={16} />
                      View
                    </Link>
                  )}

                  <button
                    className="dashboard-delete-button"
                    onClick={() => deletePost(post._id)}
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>

                </div>

              </div>
            </div>

          ))}

        </div>

      )}

      {/* PROFILE BANNER */}
      <div className="dashboard-profile-banner">

        <div className="dashboard-profile-icon">
          <UserRound size={25} />
        </div>

        <div>
          <h3>Showcase your developer profile</h3>

          <p>
            Let other developers discover your articles
            and learn about you.
          </p>
        </div>

        <Link to={`/profile/${user?._id}`}>
          View Profile
        </Link>

      </div>

    </div>
  );
}

export default Dashboard;
