
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  CalendarDays,
  FileText,
  ArrowRight,
  UserRound,
  Clock
} from "lucide-react";

import API from "../api/axios";

function Profile() {
  const { id } = useParams();

  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(`/users/${id}`);

        setProfile(response.data.user);
        setPosts(
          Array.isArray(response.data.posts)
            ? response.data.posts
            : []
        );

      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to load developer profile."
        );
      } finally {
        setLoading(false);
      }
    };

    getProfile();
  }, [id]);

  if (loading) {
    return (
      <div className="profile-loading">
        Loading developer profile...
      </div>
    );
  }

  if (error) {
    return (
      <div className="profile-error">
        <h2>Profile unavailable</h2>
        <p>{error}</p>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="profile-error">
        <h2>Developer not found</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  const initials = profile.name
    ?.split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const joinedDate = profile.createdAt
    ? new Date(profile.createdAt).toLocaleDateString(
        "en-US",
        {
          month: "long",
          year: "numeric"
        }
      )
    : "Developer community member";

  return (
    <div className="profile-page">

      <div className="profile-header-card">

        <div className="profile-header-top">
          <div className="profile-avatar">
            {profile.avatar ? (
              <img
                src={profile.avatar}
                alt={profile.name}
              />
            ) : (
              <span>
                {initials || <UserRound size={38} />}
              </span>
            )}
          </div>

          <div className="profile-main-info">
            <span className="profile-label">
              DEVELOPER PROFILE
            </span>

            <h1>{profile.name}</h1>

            <p>
              {profile.bio ||
                "Developer and technology enthusiast. Sharing knowledge and learning every day."}
            </p>
          </div>
        </div>

        <div className="profile-information">

          <div className="profile-info-item">
            <CalendarDays size={17} />
            <span>Joined {joinedDate}</span>
          </div>

          <div className="profile-info-item">
            <FileText size={17} />
            <span>
              {posts.length} Published{" "}
              {posts.length === 1 ? "Article" : "Articles"}
            </span>
          </div>

        </div>

      </div>

      <div className="profile-posts-section">

        <div className="profile-posts-heading">
          <div>
            <h2>Published Articles</h2>
            <p>Explore articles written by {profile.name}.</p>
          </div>

          <span className="profile-post-count">
            {posts.length} Articles
          </span>
        </div>

        {posts.length === 0 ? (
          <div className="profile-empty-state">
            <div className="profile-empty-icon">
              <FileText size={30} />
            </div>

            <h3>No published articles yet</h3>

            <p>
              This developer hasn't published any articles.
              Check back later!
            </p>

            <Link to="/">
              Explore Articles
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="profile-posts-grid">

            {posts.map((post) => {
              const wordCount = post.content
                ?.trim()
                .split(/\s+/)
                .filter(Boolean).length || 0;

              const readingTime = Math.max(
                1,
                Math.ceil(wordCount / 200)
              );

              return (
                <article
                  className="profile-post-card"
                  key={post._id}
                >

                  {post.coverImage ? (
                    <Link
                      to={`/post/${post.slug}`}
                      className="profile-post-cover"
                    >
                      <img
                        src={post.coverImage}
                        alt={post.title}
                      />
                    </Link>
                  ) : (
                    <div className="profile-post-cover-placeholder">
                      <FileText size={35} />
                    </div>
                  )}

                  <div className="profile-post-content">

                    <div className="profile-post-meta">
                      <span>
                        <CalendarDays size={13} />
                        {new Date(
                          post.createdAt
                        ).toLocaleDateString()}
                      </span>

                      <span>
                        <Clock size={13} />
                        {readingTime} min read
                      </span>
                    </div>

                    <Link
                      to={`/post/${post.slug}`}
                      className="profile-post-title"
                    >
                      {post.title}
                    </Link>

                    <p className="profile-post-excerpt">
                      {post.content
                        ?.replace(/[#*`>\-\[\]()]/g, "")
                        .slice(0, 140)}
                      {post.content?.length > 140 ? "..." : ""}
                    </p>

                    {post.tags?.length > 0 && (
                      <div className="profile-post-tags">
                        {post.tags.slice(0, 3).map((tag, index) => (
                          <Link
                            to={`/tag/${encodeURIComponent(tag)}`}
                            key={`${tag}-${index}`}
                          >
                            #{tag}
                          </Link>
                        ))}
                      </div>
                    )}

                    <Link
                      to={`/post/${post.slug}`}
                      className="profile-read-more"
                    >
                      Read Article
                      <ArrowRight size={15} />
                    </Link>

                  </div>

                </article>
              );
            })}

          </div>
        )}

      </div>

    </div>
  );
}

export default Profile;
