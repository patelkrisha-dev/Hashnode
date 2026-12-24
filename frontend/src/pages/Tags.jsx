
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Code2, ArrowUpRight, Hash } from "lucide-react";
import API from "../api/axios";

function Tags() {
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getTags = async () => {
      try {
        const response = await API.get("/tags");
        setTags(response.data);
      } catch (error) {
        setError("Unable to load tags.");
      } finally {
        setLoading(false);
      }
    };

    getTags();
  }, []);

  if (loading) {
    return (
      <div style={styles.message}>
        Loading technology topics...
      </div>
    );
  }

  if (error) {
    return <div style={styles.message}>{error}</div>;
  }

  return (
    <div style={styles.page}>

      <div style={styles.container}>

        <div style={styles.heading}>
          <div style={styles.iconBox}>
            <Code2 size={28} color="#60a5fa" />
          </div>

          <span style={styles.eyebrow}>
            EXPLORE THE DEVELOPER COMMUNITY
          </span>

          <h1 style={styles.title}>
            Explore Technology Topics
          </h1>

          <p style={styles.description}>
            Discover technical blogs, tutorials, and ideas
            across your favorite technologies.
          </p>
        </div>

        <div style={styles.sectionHeading}>
          <div>
            <h2 style={styles.sectionTitle}>
              Popular Technologies
            </h2>
            <p style={styles.sectionDescription}>
              Choose a topic to explore published articles.
            </p>
          </div>

          <span style={styles.topicCount}>
            {tags.length} Topics
          </span>
        </div>

        {tags.length === 0 ? (
          <div style={styles.empty}>
            <Hash size={35} color="#60a5fa" />
            <h3>No technology tags available yet.</h3>
            <p>Publish a blog with technology tags to get started.</p>
          </div>
        ) : (

          <div style={styles.grid}>

            {tags.map((tag, index) => (

              <Link
                key={tag._id}
                to={`/tag/${encodeURIComponent(tag._id)}`}
                style={{
                  ...styles.card,
                  borderTop: `3px solid ${
                    ["#60a5fa", "#a78bfa", "#34d399", "#fbbf24"][
                      index % 4
                    ]
                  }`
                }}
              >

                <div style={styles.cardTop}>
                  <div style={styles.hashIcon}>
                    <Hash size={21} />
                  </div>

                  <ArrowUpRight
                    size={20}
                    color="#60a5fa"
                  />
                </div>

                <h3 style={styles.tagName}>
                  {tag._id}
                </h3>

                <p style={styles.postCount}>
                  {tag.count} published posts
                </p>

                <span style={styles.exploreText}>
                  Explore articles →
                </span>

              </Link>

            ))}

          </div>

        )}

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#101827",
    padding: "55px 25px",
    color: "#f8fafc"
  },

  container: {
    maxWidth: "1100px",
    margin: "auto"
  },

  heading: {
    textAlign: "center",
    marginBottom: "65px"
  },

  iconBox: {
    width: "58px",
    height: "58px",
    borderRadius: "16px",
    background: "#1e3a5f",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 22px"
  },

  eyebrow: {
    color: "#60a5fa",
    fontSize: "12px",
    fontWeight: "700",
    letterSpacing: "2px"
  },

  title: {
    fontSize: "38px",
    fontWeight: "800",
    color: "#ffffff",
    margin: "15px 0"
  },

  description: {
    fontSize: "16px",
    lineHeight: "1.7",
    color: "#cbd5e1",
    maxWidth: "600px",
    margin: "auto"
  },

  sectionHeading: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
    marginBottom: "25px"
  },

  sectionTitle: {
    color: "#ffffff",
    fontSize: "23px",
    margin: "0 0 8px"
  },

  sectionDescription: {
    color: "#cbd5e1",
    fontSize: "14px",
    margin: 0
  },

  topicCount: {
    background: "#1e3a5f",
    color: "#93c5fd",
    padding: "9px 16px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px"
  },

  card: {
    display: "block",
    padding: "23px",
    borderRadius: "13px",
    background: "#1e293b",
    border: "1px solid #334155",
    textDecoration: "none",
    transition: "0.2s"
  },

  cardTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px"
  },

  hashIcon: {
    width: "40px",
    height: "40px",
    borderRadius: "10px",
    background: "#263d5b",
    color: "#60a5fa",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },

  tagName: {
    color: "#ffffff",
    fontSize: "20px",
    fontWeight: "700",
    margin: "0 0 10px"
  },

  postCount: {
    color: "#cbd5e1",
    fontSize: "14px",
    marginBottom: "20px"
  },

  exploreText: {
    color: "#60a5fa",
    fontSize: "13px",
    fontWeight: "600"
  },

  empty: {
    textAlign: "center",
    background: "#1e293b",
    padding: "45px 20px",
    borderRadius: "14px",
    color: "#ffffff"
  },

  message: {
    minHeight: "100vh",
    background: "#101827",
    color: "#ffffff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "18px"
  }
};

export default Tags;
