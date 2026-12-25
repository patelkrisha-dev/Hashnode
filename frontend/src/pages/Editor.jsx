import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import {
  ArrowLeft,
  Eye,
  PenLine,
  Image,
  Tag,
  FileText,
  Save,
  Send
} from "lucide-react";

import API from "../api/axios";

function Editor() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [tags, setTags] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(Boolean(id));
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!id) {
      setFetching(false);
      return;
    }

    const getPost = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await API.get("/posts/my-posts", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const post = response.data.posts.find(
          (item) => item._id === id
        );

        if (!post) {
          setError("Post not found.");
          return;
        }

        setTitle(post.title);
        setContent(post.content);
        setCoverImage(post.coverImage || "");
        setTags(post.tags?.join(", ") || "");

      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to load post."
        );
      } finally {
        setFetching(false);
      }
    };

    getPost();
  }, [id]);

  const handleSubmit = async (status) => {
    if (!title.trim() || !content.trim()) {
      setError("Please enter both blog title and content.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const token = localStorage.getItem("token");

      const postData = {
        title: title.trim(),
        content,
        coverImage: coverImage.trim(),
        tags: tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        status
      };

      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      if (id) {
        await API.put(`/posts/${id}`, postData, config);
      } else {
        await API.post("/posts", postData, config);
      }

      setSuccess(
        status === "published"
          ? "Your blog has been published successfully!"
          : "Your draft has been saved successfully!"
      );

      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to save your blog. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="editor-loading">
        Loading your blog editor...
      </div>
    );
  }

  return (
    <div className="editor-container">

      <div className="editor-topbar">
        <button
          className="editor-back-button"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <span className="editor-topbar-label">
          {id ? "EDIT ARTICLE" : "NEW ARTICLE"}
        </span>
      </div>

      <div className="editor-heading">
        <div>
          <p className="editor-eyebrow">
            DEVELOPER BLOGGING PLATFORM
          </p>

          <h1>
            {id ? "Edit your story" : "Create something amazing."}
          </h1>

          <p>
            Share your knowledge and ideas with the developer community.
          </p>
        </div>
      </div>

      {error && (
        <div className="editor-error">
          {error}
        </div>
      )}

      {success && (
        <div className="editor-success">
          {success}
        </div>
      )}

      <div className="editor-workspace">

        <div className="editor-main">

          <div className="editor-panel">

            <div className="editor-panel-heading">
              <FileText size={19} />
              <h2>Article Details</h2>
            </div>

            <label className="editor-label">
              Blog Title
            </label>

            <input
              className="editor-input editor-title-input"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Enter an interesting blog title..."
              maxLength={150}
            />

            <p className="editor-character-count">
              {title.length}/150 characters
            </p>

            <label className="editor-label">
              <Image size={16} />
              Cover Image URL
            </label>

            <input
              className="editor-input"
              value={coverImage}
              onChange={(event) => setCoverImage(event.target.value)}
              placeholder="https://example.com/your-image.jpg"
            />

            {coverImage && (
              <div className="editor-cover-preview">
                <img
                  src={coverImage}
                  alt="Cover preview"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              </div>
            )}

            <label className="editor-label">
              <Tag size={16} />
              Technology Tags
            </label>

            <input
              className="editor-input"
              value={tags}
              onChange={(event) => setTags(event.target.value)}
              placeholder="JavaScript, React, Node.js"
            />

            <p className="editor-help-text">
              Separate multiple tags using commas.
            </p>

          </div>

          <div className="editor-panel editor-writing-panel">

            <div className="editor-writing-heading">
              <div>
                <h2>Write Your Article</h2>
                <p>Markdown is supported.</p>
              </div>

              <div className="editor-view-toggle">

                <button
                  className={!showPreview ? "active" : ""}
                  onClick={() => setShowPreview(false)}
                  type="button"
                >
                  <PenLine size={16} />
                  Write
                </button>

                <button
                  className={showPreview ? "active" : ""}
                  onClick={() => setShowPreview(true)}
                  type="button"
                >
                  <Eye size={16} />
                  Preview
                </button>

              </div>
            </div>

            {showPreview ? (

              <div className="editor-markdown-preview">

                <h1>{title || "Your Blog Title"}</h1>

                <ReactMarkdown
                  components={{
                    code({ children, className }) {
                      const match = /language-(\w+)/.exec(
                        className || ""
                      );

                      return match ? (
                        <SyntaxHighlighter
                          style={oneDark}
                          language={match[1]}
                          PreTag="div"
                        >
                          {String(children).replace(/\n$/, "")}
                        </SyntaxHighlighter>
                      ) : (
                        <code>{children}</code>
                      );
                    }
                  }}
                >
                  {content || "Your blog preview will appear here."}
                </ReactMarkdown>

              </div>

            ) : (

              <textarea
                className="editor-content-input"
                value={content}
                onChange={(event) => setContent(event.target.value)}
                placeholder={"# Introduction\n\nWrite your technical blog here...\n\n## Getting Started\n\nExplain your topic here.\n\n```javascript\nconsole.log('Hello World');\n```"}
              />

            )}

            <div className="editor-word-count">
              {content.trim()
                ? content.trim().split(/\s+/).length
                : 0} words
            </div>

          </div>

        </div>

        <aside className="editor-sidebar">

          <div className="editor-publish-panel">

            <h3>Publishing</h3>

            <p>
              Save your work as a draft or publish it for everyone to read.
            </p>

            <button
              className="editor-draft-button"
              onClick={() => handleSubmit("draft")}
              disabled={loading}
            >
              <Save size={17} />
              Save Draft
            </button>

            <button
              className="editor-publish-button"
              onClick={() => handleSubmit("published")}
              disabled={loading}
            >
              <Send size={17} />
              {loading ? "Saving..." : "Publish Article"}
            </button>

          </div>

          <div className="editor-tips-panel">

            <h3>Writing Tips</h3>

            <ul>
              <li>Choose a clear and interesting title.</li>
              <li>Use headings to organize your content.</li>
              <li>Add code examples where useful.</li>
              <li>Use relevant technology tags.</li>
              <li>Preview your article before publishing.</li>
            </ul>

          </div>

        </aside>

      </div>

    </div>
  );
}

export default Editor;