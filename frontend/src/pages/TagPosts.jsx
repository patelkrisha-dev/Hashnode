
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, UserRound } from "lucide-react";
import API from "../api/axios";

function TagPosts() {
  const { tag } = useParams();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getPosts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(
          `/tags/${encodeURIComponent(tag)}`
        );

        setPosts(
          Array.isArray(response.data) ? response.data : []
        );

      } catch (error) {
        setError("Unable to load posts for this tag.");
      } finally {
        setLoading(false);
      }
    };

    getPosts();
  }, [tag]);

  if (loading) {
    return (
      <div className="tag-posts-loading">
        Loading posts...
      </div>
    );
  }

  if (error) {
    return (
      <div className="tag-posts-error">
        {error}
      </div>
    );
  }

  return (
    <div className="tag-posts-container">

      <Link to="/tags" className="tag-back-link">
        <ArrowLeft size={18} />
        Back to Tags
      </Link>

      <div className="tag-posts-heading">
        <p>EXPLORE TOPICS</p>
        <h1>
          Blogs about <span>#{tag}</span>
        </h1>
        <p className="tag-posts-subtitle">
          Discover articles and ideas from the developer community.
        </p>
      </div>

      {posts.length === 0 ? (

        <div className="tag-posts-empty">
          <h2>No blogs found</h2>
          <p>
            There are currently no published blogs for this tag.
          </p>
          <Link to="/" className="tag-explore-button">
            Explore Blogs
          </Link>
        </div>

      ) : (

        <div className="tag-posts-list">

          {posts.map((post) => (

            <article
              key={post._id}
              className="tag-post-card"
            >

              {post.coverImage && (
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="tag-post-cover"
                />
              )}

              <div className="tag-post-content">

                <h2>{post.title}</h2>

                <div className="tag-post-author">
                  <UserRound size={16} />
                  <span>
                    {post.author?.name || "Unknown Author"}
                  </span>

                  {post.createdAt && (
                    <>
                      <CalendarDays size={15} />
                      <span>
                        {new Date(post.createdAt).toLocaleDateString()}
                      </span>
                    </>
                  )}
                </div>

                <p className="tag-post-description">
                  {post.content
                    ?.replace(/[#*`>\-\[\]]/g, "")
                    .substring(0, 180)}
                  ...
                </p>

                <div className="tag-post-footer">

                  <div className="tag-post-tags">
                    {post.tags?.map((item, index) => (
                      <span key={`${item}-${index}`}>
                        #{item}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={`/post/${post.slug}`}
                    className="tag-read-more"
                  >
                    Read More →
                  </Link>

                </div>

              </div>

            </article>

          ))}

        </div>

      )}

    </div>
  );
}

export default TagPosts;
