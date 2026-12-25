import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  UserRound,
  Tag
} from "lucide-react";

import API from "../api/axios";

function PostDetails() {
  const { slug } = useParams();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getPost = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(`/posts/${slug}`);
        setPost(response.data.post);

      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to load this blog."
        );
      } finally {
        setLoading(false);
      }
    };

    getPost();
  }, [slug]);

  if (loading) {
    return (
      <div className="post-loading">
        Loading article...
      </div>
    );
  }

  if (error) {
    return (
      <div className="post-error-container">
        <h2>Unable to load article</h2>
        <p>{error}</p>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="post-error-container">
        <h2>Article not found.</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  const wordCount = post.content
    ?.trim()
    .split(/\s+/)
    .filter(Boolean).length || 0;

  const readingTime = Math.max(
    1,
    Math.ceil(wordCount / 200)
  );

  const authorName = post.author?.name || "Unknown Author";

  const initials = authorName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="post-details-container">

      <Link to="/" className="post-back-link">
        <ArrowLeft size={17} />
        Back to Home
      </Link>

      <article className="post-article">

        <header className="post-article-header">

          <div className="post-category">
            <span>DEVELOPER ARTICLE</span>
          </div>

          <h1>{post.title}</h1>

          <p className="post-subtitle">
            Explore this article and learn something new
            from the developer community.
          </p>

          <div className="post-author-section">

            <Link
              to={`/profile/${post.author?._id}`}
              className="post-author-avatar"
            >
              {post.author?.avatar ? (
                <img
                  src={post.author.avatar}
                  alt={authorName}
                />
              ) : (
                <span>{initials || <UserRound size={22} />}</span>
              )}
            </Link>

            <div className="post-author-info">

              <Link to={`/profile/${post.author?._id}`}>
                {authorName}
              </Link>

              <div className="post-meta">

                <span>
                  <CalendarDays size={14} />
                  {new Date(post.createdAt).toLocaleDateString(
                    "en-US",
                    {
                      day: "numeric",
                      month: "long",
                      year: "numeric"
                    }
                  )}
                </span>

                <span>
                  <Clock size={14} />
                  {readingTime} min read
                </span>

              </div>

            </div>

          </div>

        </header>

        {post.coverImage && (
          <div className="post-cover-wrapper">
            <img
              src={post.coverImage}
              alt={post.title}
              className="post-cover-image"
            />
          </div>
        )}

        {post.tags?.length > 0 && (
          <div className="post-tags-section">

            <div className="post-tags-heading">
              <Tag size={16} />
              Topics
            </div>

            <div className="post-tags">
              {post.tags.map((tag, index) => (
                <Link
                  to={`/tag/${encodeURIComponent(tag)}`}
                  key={`${tag}-${index}`}
                >
                  #{tag}
                </Link>
              ))}
            </div>

          </div>
        )}

        <div className="markdown-content">

          <ReactMarkdown
            components={{
              code({ children, className, ...props }) {
                const match = /language-(\w+)/.exec(
                  className || ""
                );

                return match ? (
                  <SyntaxHighlighter
                    style={oneDark}
                    language={match[1]}
                    PreTag="div"
                    showLineNumbers
                  >
                    {String(children).replace(/\n$/, "")}
                  </SyntaxHighlighter>
                ) : (
                  <code className={className} {...props}>
                    {children}
                  </code>
                );
              }
            }}
          >
            {post.content || ""}
          </ReactMarkdown>

        </div>

        <div className="post-end-section">
          <div className="post-end-line"></div>

          <h3>Thanks for reading!</h3>

          <p>
            Keep learning, keep building, and keep sharing
            your knowledge with the developer community.
          </p>

          <Link to={`/profile/${post.author?._id}`}>
            View Author Profile
          </Link>
        </div>

      </article>

    </div>
  );
}

export default PostDetails;