
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";

import Home from "./pages/home";
import Login from "./pages/login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Editor from "./pages/Editor";
import PostDetails from "./pages/PostDetails";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Tags from "./pages/Tags";
import TagPosts from "./pages/TagPosts";

function RootRedirect() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return <Navigate to={user ? "/dashboard" : "/login"} replace />;
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* First Page */}
        <Route path="/" element={<RootRedirect />} />

        {/* Public Pages */}
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/post/:slug" element={<PostDetails />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/tags" element={<Tags />} />
        <Route path="/tag/:tag" element={<TagPosts />} />

        {/* Protected Pages */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/editor/new" element={<Editor />} />
          <Route path="/editor/:id" element={<Editor />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
