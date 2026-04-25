import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import { AuthProvider } from "./context/AuthContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import MyCourses from "./pages/MyCourses";
import Dashboard from "./pages/Dashboard";
import CourseDetails from "./pages/CourseDetails";
import LessonViewer from "./pages/LessonViewer";
import ApiDocs from "./pages/ApiDocs";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />

            <Route
              path="profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />

            <Route
              path="my-courses"
              element={
                <ProtectedRoute roles={["student"]}>
                  <MyCourses />
                </ProtectedRoute>
              }
            />

            <Route
              path="dashboard"
              element={
                <ProtectedRoute roles={["teacher", "admin"]}>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route path="course/:id" element={<CourseDetails />} />

            <Route
              path="lesson/:id"
              element={
                <ProtectedRoute>
                  <LessonViewer />
                </ProtectedRoute>
              }
            />

            <Route path="api-docs" element={<ApiDocs />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
