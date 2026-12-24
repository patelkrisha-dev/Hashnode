
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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

  if (loading) return <h2>Loading tags...</h2>;

  if (error) return <p>{error}</p>;

  return (
    <div style={{ maxWidth: "1000px", margin: "auto", padding: "30px" }}>
      <h1>Explore Technology Topics</h1>

      <p>Discover blogs based on your favorite technologies.</p>

      {tags.length === 0 ? (
        <p>No technology tags available yet.</p>
      ) : (
        <div style={gridStyle}>
          {tags.map((tag) => (
            <Link
              key={tag._id}
              to={`/tag/${encodeURIComponent(tag._id)}`}
              style={tagCardStyle}
            >
              <h3>#{tag._id}</h3>
              <p>{tag.count} published posts</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "20px",
  marginTop: "30px"
};

const tagCardStyle = {
  padding: "20px",
  border: "1px solid #e5e7eb",
  borderRadius: "10px",
  backgroundColor: "#eef2ff",
  color: "#4338ca",
  textDecoration: "none"
};

export default Tags;
