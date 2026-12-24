
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Search,
  PenLine,
  Code2,
  Sparkles
} from "lucide-react";

import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

function Home() {
  const { user } = useAuth();

  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getPosts = async (searchText = "") => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/posts", {
        params: {
          search: searchText
        }
      });

      const postData = Array.isArray(response.data)
        ? response.data
        : Array.isArray(response.data?.posts)
          ? response.data.posts
          : [];

      setPosts(postData);

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to load blogs."
      );
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    getPosts(search);
  };

  const handleClear = () => {
    setSearch("");
    getPosts("");
  };

  return (
    <div className="home-container">

      {/* HERO SECTION */}

      <section className="hero-section">

        <div className="hero-content">

          <div className="hero-brand">
            <Code2 size={25} />
            <span>hashnode.</span>
          </div>

          <div className="hero-label">
            <Sparkles size={15} />
            <span>THE DEVELOPER BLOGGING PLATFORM</span>
          </div>

          <h1>
            Your Ideas.
            <br />
            <span>Your Code. Your Blog.</span>
          </h1>

          <p className="hero-description">
            A place for developers to write, publish, and share
            their knowledge with the world. Turn your ideas into
            stories that inspire other developers.
          </p>

          <div className="hero-buttons">

            <Link
              to={user ? "/editor/new" : "/register"}
              className="hero-primary-button"
            >
              Start Writing
              <ArrowRight size={19} />
            </Link>

            <a
              href="#published-blogs"
              className="hero-secondary-button"
            >
              Explore Blogs
            </a>

          </div>

          <div className="hero-features">
            <span>
              <PenLine size={16} />
              Write in Markdown
            </span>

            <span>
              <Code2 size={16} />
              Share Code
            </span>

            <span>
              <Sparkles size={16} />
              Grow Together
            </span>
          </div>

        </div>

        {/* EDITOR PREVIEW */}

        <div className="hero-editor">

          <div className="editor-window">

            <div className="editor-window-header">

              <div className="editor-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <span className="editor-file-name">
                my-first-blog.md
              </span>

              <span className="editor-saved">
                Saved
              </span>

            </div>

            <div className="editor-window-body">

              <div className="editor-author">
                <div className="editor-author-avatar">K</div>
                <div>
                  <strong>Developer</strong>
                  <span>Drafting a new story</span>
                </div>
              </div>

              <div className="editor-writing">

                <span className="editor-small-label">
                  TITLE
                </span>

                <h2>
                  Getting Started with Web Development
                </h2>

                <div className="editor-tags">
                  <span>#JavaScript</span>
                  <span>#React</span>
                  <span>#WebDev</span>
                </div>

                <div className="editor-divider"></div>

                <p>
                  Every great developer starts with a single line
                  of code. Let's explore the journey of building
                  something amazing...
                </p>

                <div className="editor-code-block">
                  <span className="code-comment">
                    // Your first JavaScript program
                  </span>
                  <p>
                    <span className="code-purple">const</span>{" "}
                    message ={" "}
                    <span className="code-green">
                      "Hello, Developer!"
                    </span>;
                  </p>
                  <p>
                    console.log(message);
                  </p>
                </div>

              </div>

              <div className="editor-window-footer">
                <span>Markdown supported</span>
                <span>Ready to publish ↗</span>
              </div>

            </div>

          </div>

          <div className="hero-floating-card">
            <Sparkles size={18} />
            <div>
              <strong>Your voice matters.</strong>
              <span>Share what you learn.</span>
            </div>
          </div>

        </div>

      </section>

      {/* BLOG FEED SECTION */}

      <section className="published-section" id="published-blogs">

        <div className="published-heading">

          <div>
            <span className="section-label">
              DEVELOPER COMMUNITY
            </span>

            <h2>Explore Developer Stories</h2>

            <p>
              Discover ideas, tutorials, and experiences shared
              by developers.
            </p>
          </div>

          <Link to="/tags" className="explore-tags-link">
            Explore Tags
            <ArrowRight size={17} />
          </Link>

        </div>

        {/* SEARCH */}

        <form className="home-search" onSubmit={handleSearch}>

          <Search size={20} />

          <input
            type="text"
            placeholder="Search blogs by title..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <button type="submit">
            Search
          </button>

          {search && (
            <button
              type="button"
              className="clear-search-button"
              onClick={handleClear}
            >
              Clear
            </button>
          )}

        </form>

        {/* LOADING */}

        {loading && (
          <div className="home-message">
            Loading developer stories...
          </div>
        )}

        {/* ERROR */}

        {error && (
          <div className="home-message error-message">
            {error}
          </div>
        )}

        {/* EMPTY STATE */}

        {!loading && !error && posts.length === 0 && (
          <div className="home-empty-state">

            <Code2 size={35} />

            <h3>No published blogs found</h3>

            <p>
              Try another search or be the first to publish
              a developer story.
            </p>

            <Link to={user ? "/editor/new" : "/register"}>
              Write Your First Blog
              <ArrowRight size={17} />
            </Link>

          </div>
        )}

        {/* BLOG CARDS */}

        {!loading && !error && posts.length > 0 && (

          <div className="post-list">

            {posts.map((post) => (

              <article className="post-card" key={post._id}>

                {post.coverImage && (
                  <Link to={`/post/${post.slug}`}>
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="post-cover-image"
                    />
                  </Link>
                )}

                <div className="post-card-content">

                  <div className="post-card-author">

                    <div className="post-author-avatar">
                      {post.author?.name?.charAt(0).toUpperCase() || "D"}
                    </div>

                    <Link to={`/profile/${post.author?._id}`}>
                      {post.author?.name || "Unknown Author"}
                    </Link>

                    <span>
                      {post.createdAt
                        ? new Date(post.createdAt).toLocaleDateString()
                        : ""}
                    </span>

                  </div>

                  <h2>
                    <Link to={`/post/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h2>

                  <p className="post-excerpt">
                    {post.content
                      ?.replace(/[#*`_>\[\]]/g, "")
                      .substring(0, 180)}
                    {post.content?.length > 180 ? "..." : ""}
                  </p>

                  <div className="post-tags">
                    {post.tags?.map((tag, index) => (
                      <Link
                        to={`/tag/${encodeURIComponent(tag)}`}
                        key={index}
                      >
                        #{tag}
                      </Link>
                    ))}
                  </div>

                  <Link
                    to={`/post/${post.slug}`}
                    className="post-read-more"
                  >
                    Read Article
                    <ArrowRight size={16} />
                  </Link>

                </div>

              </article>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}

export default Home;
