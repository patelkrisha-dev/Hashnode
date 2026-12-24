
import { useEffect, useState } from "react";
import {
  UserRound,
  Image,
  FileText,
  Save,
  Camera
} from "lucide-react";

import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

function Settings() {
  const { user, updateUser } = useAuth();

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [avatar, setAvatar] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setBio(user.bio || "");
      setAvatar(user.avatar || "");
    }
  }, [user]);

  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const token = localStorage.getItem("token");

      await API.put(
        "/users/profile",
        {
          name: name.trim(),
          bio: bio.trim(),
          avatar: avatar.trim()
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const response = await API.get("/users/profile", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      updateUser(response.data);

      setMessage("Profile updated successfully!");

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to update profile."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="settings-page">

      <div className="settings-header">
        <span className="settings-label">
          ACCOUNT SETTINGS
        </span>

        <h1>Profile Settings</h1>

        <p>
          Manage your developer profile and personal information.
        </p>
      </div>

      <div className="settings-card">

        <div className="settings-card-heading">
          <div className="settings-heading-icon">
            <UserRound size={21} />
          </div>

          <div>
            <h2>Public Profile</h2>
            <p>
              This information will be visible to other developers.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="settings-avatar-section">

            <div className="settings-avatar-preview">
              {avatar.trim() ? (
                <img
                  src={avatar.trim()}
                  alt="Profile preview"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  onLoad={(e) => {
                    e.currentTarget.style.display = "block";
                  }}
                />
              ) : (
                <span>
                  {initials || <UserRound size={35} />}
                </span>
              )}
            </div>

            <div className="settings-avatar-text">
              <h3>Profile Picture</h3>
              <p>
                Add an image URL to personalize your profile.
              </p>
            </div>

          </div>

          <div className="settings-field">

            <label>
              <UserRound size={16} />
              Display Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your display name"
              maxLength={50}
              required
            />

          </div>

          <div className="settings-field">

            <label>
              <FileText size={16} />
              Developer Bio
            </label>

            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell the developer community about yourself..."
              rows={5}
              maxLength={300}
            />

            <span className="settings-character-count">
              {bio.length}/300 characters
            </span>

          </div>

          <div className="settings-field">

            <label>
              <Image size={16} />
              Avatar Image URL
            </label>

            <input
              type="url"
              value={avatar}
              onChange={(e) => setAvatar(e.target.value)}
              placeholder="https://example.com/profile.jpg"
            />

            <span className="settings-field-hint">
              Paste a publicly accessible image URL.
            </span>

          </div>

          {message && (
            <div className="settings-success">
              {message}
            </div>
          )}

          {error && (
            <div className="settings-error">
              {error}
            </div>
          )}

          <div className="settings-form-footer">

            <button
              type="submit"
              disabled={loading || !name.trim()}
            >
              <Save size={17} />
              {loading ? "Saving Changes..." : "Save Changes"}
            </button>

          </div>

        </form>

      </div>

      <div className="settings-tip">
        <Camera size={19} />

        <p>
          <strong>Tip:</strong> Use a clear profile picture and
          a short developer bio to help other developers
          recognize you.
        </p>
      </div>

    </div>
  );
}

export default Settings;
