import { useState, useEffect } from "react";
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Copy,
  Check,
  Terminal,
  Shield,
  User,
  Book,
  MessageSquare,
  Users,
  Star,
  Play,
  Loader2,
  Key,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const ApiDocs = () => {
  const { user } = useAuth();
  const [expandedModules, setExpandedModules] = useState(["Auth"]);
  const [copiedEndpoint, setCopiedEndpoint] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [executing, setExecuting] = useState(null);
  const [responses, setResponses] = useState({});
  const [expandedTryIt, setExpandedTryIt] = useState(null);
  const [paramValues, setParamValues] = useState({});
  const [bodyValues, setBodyValues] = useState({});

  const toggleModule = (module) => {
    setExpandedModules((prev) =>
      prev.includes(module)
        ? prev.filter((m) => m !== module)
        : [...prev, module],
    );
  };

  const copyToClipboard = (text, endpoint) => {
    navigator.clipboard.writeText(text);
    setCopiedEndpoint(endpoint);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopiedEndpoint(null), 2000);
  };

  const saveToken = () => {
    localStorage.setItem("token", token);
    toast.success("Token saved!");
  };

  const extractParams = (path) => {
    const matches = path.match(/:(\w+)/g);
    return matches ? matches.map((m) => m.replace(":", "")) : [];
  };

  const buildUrl = (path) => {
    let url = path;
    const params = extractParams(path);
    params.forEach((p) => {
      const value = paramValues[p] || "";
      url = url.replace(`:${p}`, value);
    });
    return url.replace("/api", "http://localhost:3001/api");
  };

  const executeRequest = async (moduleName, endpoint) => {
    const key = `${moduleName}-${endpoint.path}`;
    setExecuting(key);

    const url = buildUrl(endpoint.path);
    const method = endpoint.method;
    const body = bodyValues[key] ? JSON.parse(bodyValues[key]) : null;

    const headers = {
      "Content-Type": "application/json",
    };

    if (endpoint.auth) {
      if (!token) {
        toast.error("Please enter your auth token first!");
        setExecuting(null);
        return;
      }
      headers["Authorization"] = `Bearer ${token}`;
    }

    try {
      const options = { method, headers };
      if (body && method !== "GET") {
        options.body = JSON.stringify(body);
      }

      const response = await fetch(url, options);
      const data = await response.json();

      setResponses((prev) => ({
        ...prev,
        [key]: {
          status: response.status,
          statusText: response.statusText,
          data,
          ok: response.ok,
        },
      }));

      toast.success(`Request ${response.ok ? "successful" : "completed"}!`);
    } catch (error) {
      setResponses((prev) => ({
        ...prev,
        [key]: {
          status: 0,
          statusText: "Error",
          data: { message: error.message },
          ok: false,
        },
      }));
      toast.error("Request failed!");
    } finally {
      setExecuting(null);
    }
  };

  const getStatusColor = (status) => {
    if (status >= 200 && status < 300)
      return "bg-emerald-100 text-emerald-700 border-emerald-200";
    if (status >= 400 && status < 500)
      return "bg-amber-100 text-amber-700 border-amber-200";
    if (status >= 500) return "bg-rose-100 text-rose-700 border-rose-200";
    return "bg-gray-100 text-gray-700 border-gray-200";
  };

  const getMethodColor = (method) => {
    const colors = {
      GET: "bg-emerald-500 text-white",
      POST: "bg-blue-500 text-white",
      PATCH: "bg-amber-500 text-white",
      DELETE: "bg-rose-500 text-white",
    };
    return colors[method] || "bg-gray-500 text-white";
  };

  const modules = [
    {
      name: "Auth",
      icon: <User size={20} />,
      description: "User authentication and registration",
      endpoints: [
        {
          method: "POST",
          path: "/api/auth/login",
          description: "Login with email and password",
          auth: false,
          body: { email: "user@example.com", password: "password123" },
          response: {
            message: "login success!",
            user: {},
            token: "Bearer <jwt_token>",
          },
        },
        {
          method: "POST",
          path: "/api/auth/regist",
          description: "Register a new user account",
          auth: false,
          body: {
            userName: "John",
            email: "john@example.com",
            password: "password123",
            role: "student",
          },
          response: { message: "register success!", user: {} },
        },
      ],
    },
    {
      name: "Admin",
      icon: <Shield size={20} />,
      description: "Admin operations",
      endpoints: [
        {
          method: "POST",
          path: "/api/admin/create",
          description: "Create a new admin user",
          auth: true,
          roles: ["admin"],
          body: {
            userName: "AdminName",
            email: "admin@example.com",
            password: "password123",
            role: "admin",
          },
          response: { message: "admin created", user: {} },
        },
      ],
    },
    {
      name: "Course",
      icon: <Book size={20} />,
      description: "Course management",
      endpoints: [
        {
          method: "GET",
          path: "/api/course",
          description: "Get all courses",
          auth: false,
          response: { courses: [] },
        },
        {
          method: "GET",
          path: "/api/course/:id",
          description: "Get course by ID",
          auth: false,
          params: ["id"],
          response: { course: {} },
        },
        {
          method: "POST",
          path: "/api/course",
          description: "Create a new course",
          auth: true,
          roles: ["teacher", "admin"],
          body: {
            courseName: "Introduction to Node.js",
            courseDescription: "Learn Node.js from scratch...",
          },
          response: { message: "Course added successfully", course: {} },
        },
        {
          method: "PATCH",
          path: "/api/course/:id",
          description: "Update a course",
          auth: true,
          roles: ["creator", "admin"],
          params: ["id"],
          body: { courseName: "Updated Name" },
          response: {
            message: "Course updated successfully",
            updatedCourse: {},
          },
        },
        {
          method: "DELETE",
          path: "/api/course/:id",
          description: "Delete a course",
          auth: true,
          roles: ["creator", "admin"],
          params: ["id"],
          response: { message: "Course deleted successfully" },
        },
      ],
    },
    {
      name: "Lesson",
      icon: <BookOpen size={20} />,
      description: "Lesson management within courses",
      endpoints: [
        {
          method: "GET",
          path: "/api/lesson/course/:courseId",
          description: "Get all lessons for a course",
          auth: false,
          params: ["courseId"],
          response: { lessons: [] },
        },
        {
          method: "GET",
          path: "/api/lesson/:id",
          description: "Get lesson by ID",
          auth: false,
          params: ["id"],
          response: { lesson: {} },
        },
        {
          method: "POST",
          path: "/api/lesson",
          description: "Create a new lesson",
          auth: true,
          roles: ["teacher", "admin"],
          body: {
            lessonName: "Getting Started",
            lessonContent: "In this lesson we will...",
            order: 1,
            courseId: "60d5ecb74b...",
          },
          response: { message: "Lesson added successfully", lesson: {} },
        },
        {
          method: "PATCH",
          path: "/api/lesson/:id",
          description: "Update a lesson",
          auth: true,
          roles: ["creator", "admin"],
          params: ["id"],
          body: { lessonName: "Updated Lesson Name" },
          response: {
            message: "Lesson updated successfully",
            updatedLesson: {},
          },
        },
        {
          method: "DELETE",
          path: "/api/lesson/:id",
          description: "Delete a lesson",
          auth: true,
          roles: ["creator", "admin"],
          params: ["id"],
          response: { message: "Lesson deleted successfully" },
        },
      ],
    },
    {
      name: "Comment",
      icon: <MessageSquare size={20} />,
      description: "Comments on lessons",
      endpoints: [
        {
          method: "GET",
          path: "/api/comment/lesson/:lessonId",
          description: "Get all comments for a lesson",
          auth: false,
          params: ["lessonId"],
          response: { comments: [] },
        },
        {
          method: "POST",
          path: "/api/comment",
          description: "Add a comment to a lesson",
          auth: true,
          body: {
            lessonId: "60d5ecb74b...",
            commentContent: "This is a great lesson!",
          },
          response: { message: "Comment added successfully", comment: {} },
        },
        {
          method: "PATCH",
          path: "/api/comment/:id",
          description: "Update your comment",
          auth: true,
          roles: ["owner"],
          params: ["id"],
          body: { commentContent: "Updated comment content" },
          response: {
            message: "Comment updated successfully",
            updatedComment: {},
          },
        },
        {
          method: "DELETE",
          path: "/api/comment/:id",
          description: "Delete your comment",
          auth: true,
          roles: ["owner", "admin"],
          params: ["id"],
          response: { message: "Comment deleted successfully" },
        },
      ],
    },
    {
      name: "Enrollment",
      icon: <Users size={20} />,
      description: "Course enrollment management",
      endpoints: [
        {
          method: "POST",
          path: "/api/enrollment",
          description: "Enroll in a course",
          auth: true,
          body: { courseId: "60d5ecb74b..." },
          response: { message: "Enrolled successfully", enrollment: {} },
        },
        {
          method: "GET",
          path: "/api/enrollment/my",
          description: "Get your enrolled courses",
          auth: true,
          response: { enrollments: [] },
        },
        {
          method: "GET",
          path: "/api/enrollment/course/:courseId",
          description: "Get students enrolled in a course",
          auth: true,
          roles: ["teacher", "admin"],
          params: ["courseId"],
          response: { enrollments: [] },
        },
        {
          method: "GET",
          path: "/api/enrollment/teacher-stats",
          description: "Get teacher statistics",
          auth: true,
          roles: ["teacher", "admin"],
          response: { totalStudents: 15 },
        },
        {
          method: "GET",
          path: "/api/enrollment/admin-stats",
          description: "Get admin statistics (all enrollments and courses)",
          auth: true,
          roles: ["admin"],
          response: { totalEnrollments: 150, totalCourses: 25 },
        },
        {
          method: "DELETE",
          path: "/api/enrollment/:courseId",
          description: "Unenroll from a course",
          auth: true,
          params: ["courseId"],
          response: { message: "Unenrolled successfully" },
        },
      ],
    },
    {
      name: "Rate",
      icon: <Star size={20} />,
      description: "Course ratings",
      endpoints: [
        {
          method: "GET",
          path: "/api/rate/course/:courseId",
          description: "Get all ratings for a course",
          auth: false,
          params: ["courseId"],
          response: { rates: [], stats: { avgRate: 0, count: 0 } },
        },
        {
          method: "POST",
          path: "/api/rate",
          description: "Rate a course",
          auth: true,
          roles: ["enrolled"],
          body: { courseId: "60d5ecb74b...", rate: 5 },
          response: { message: "Rate added successfully", rate: {} },
        },
        {
          method: "PATCH",
          path: "/api/rate/:id",
          description: "Update your rating",
          auth: true,
          roles: ["owner"],
          params: ["id"],
          body: { rate: 4 },
          response: { message: "Rate updated successfully", rate: {} },
        },
        {
          method: "DELETE",
          path: "/api/rate/:id",
          description: "Delete your rating",
          auth: true,
          roles: ["owner", "admin"],
          params: ["id"],
          response: { message: "Rate deleted successfully" },
        },
        {
          method: "GET",
          path: "/api/rate/admin-stats",
          description: "Get admin statistics (average rating across all courses)",
          auth: true,
          roles: ["admin"],
          response: { avgRate: 4.2, totalRatings: 150 },
        },
      ],
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-10">
      {/* Header */}
      <div className="text-center py-10">
        <div className="flex items-center justify-center gap-3 mb-4">
          <BookOpen className="text-indigo-600" size={48} />
          <h1 className="text-4xl font-bold text-indigo-950">
            API Documentation
          </h1>
        </div>
        <p className="text-indigo-800/60 text-lg max-w-2xl mx-auto">
          Interactive API reference for the Learning Management System. Try it
          out!
        </p>
      </div>

      {/* Token Input */}
      <div className="bg-white rounded-2xl border-2 border-indigo-100 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-indigo-950 mb-4 flex items-center gap-2">
          <Key className="text-indigo-600" size={24} />
          Authentication Token
        </h2>
        <p className="text-indigo-800/60 text-sm mb-4">
          Enter your JWT token to test protected endpoints. Get it from the
          login response.
        </p>
        <div className="flex gap-3">
          <input
            type="text"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Paste your JWT token here..."
            className="flex-1 px-4 py-3 bg-indigo-50 border-2 border-indigo-100 rounded-xl focus:bg-white focus:border-indigo-500 outline-none transition text-indigo-950 font-mono text-sm"
          />
          <button
            onClick={saveToken}
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200"
          >
            Save
          </button>
        </div>
        {user && (
          <p className="text-emerald-600 text-sm mt-2 font-medium">
            Logged in as {user.userName} ({user.role})
          </p>
        )}
      </div>

      {/* Endpoints */}
      <div className="space-y-4">
        {modules.map((module) => (
          <div
            key={module.name}
            className="bg-white rounded-2xl border-2 border-indigo-100 overflow-hidden shadow-sm"
          >
            {/* Module Header */}
            <button
              onClick={() => toggleModule(module.name)}
              className="w-full px-8 py-6 flex items-center justify-between hover:bg-indigo-50/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="bg-indigo-100 p-2.5 rounded-xl text-indigo-600 border border-indigo-200">
                  {module.icon}
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-bold text-indigo-950">
                    {module.name}
                  </h3>
                  <p className="text-sm text-indigo-800/60">
                    {module.description}
                  </p>
                </div>
              </div>
              {expandedModules.includes(module.name) ? (
                <ChevronDown className="text-indigo-400" size={24} />
              ) : (
                <ChevronRight className="text-indigo-400" size={24} />
              )}
            </button>

            {/* Endpoints List */}
            {expandedModules.includes(module.name) && (
              <div className="border-t-2 border-indigo-50 divide-y divide-indigo-50">
                {module.endpoints.map((endpoint, idx) => {
                  const key = `${module.name}-${endpoint.path}`;
                  const params = extractParams(endpoint.path);
                  const hasBody = endpoint.body && endpoint.method !== "GET";
                  const isExpanded = expandedTryIt === key;
                  const response = responses[key];

                  return (
                    <div key={idx} className="p-6">
                      {/* Endpoint Header */}
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="flex items-center gap-3 flex-wrap">
                          <span
                            className={`px-3 py-1.5 rounded-lg font-bold text-sm text-white ${getMethodColor(endpoint.method)}`}
                          >
                            {endpoint.method}
                          </span>
                          <code className="text-indigo-950 font-mono font-semibold">
                            {endpoint.path}
                          </code>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              copyToClipboard(
                                endpoint.path,
                                `${module.name}-${idx}`,
                              )
                            }
                            className="text-indigo-400 hover:text-indigo-600 transition-colors p-1"
                            title="Copy endpoint"
                          >
                            {copiedEndpoint === `${module.name}-${idx}` ? (
                              <Check size={18} className="text-emerald-500" />
                            ) : (
                              <Copy size={18} />
                            )}
                          </button>
                          <button
                            onClick={() =>
                              setExpandedTryIt(isExpanded ? null : key)
                            }
                            className={`px-4 py-2 rounded-lg font-bold text-sm transition flex items-center gap-2 ${
                              isExpanded
                                ? "bg-indigo-600 text-white"
                                : "bg-indigo-100 text-indigo-600 hover:bg-indigo-200"
                            }`}
                          >
                            <Play size={16} />
                            {isExpanded ? "Close" : "Try It"}
                          </button>
                        </div>
                      </div>

                      <p className="text-indigo-800/70 mb-4">
                        {endpoint.description}
                      </p>

                      {/* Auth Badges */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {endpoint.auth ? (
                          <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-semibold border border-amber-200">
                            Requires Auth
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-semibold border border-emerald-200">
                            Public
                          </span>
                        )}
                        {endpoint.roles && (
                          <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-semibold border border-indigo-200">
                            Roles: {endpoint.roles.join(", ")}
                          </span>
                        )}
                      </div>

                      {/* Try It Form */}
                      {isExpanded && (
                        <div className="bg-indigo-50/50 rounded-xl border border-indigo-100 p-5 space-y-4">
                          {/* Path Params */}
                          {params.length > 0 && (
                            <div>
                              <p className="text-xs font-bold text-indigo-800/60 uppercase tracking-wider mb-2">
                                Path Parameters
                              </p>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {params.map((p) => (
                                  <div key={p}>
                                    <label className="text-xs text-indigo-700 font-medium mb-1 block">
                                      :{p}
                                    </label>
                                    <input
                                      type="text"
                                      placeholder={`Enter ${p}...`}
                                      value={paramValues[p] || ""}
                                      onChange={(e) =>
                                        setParamValues({
                                          ...paramValues,
                                          [p]: e.target.value,
                                        })
                                      }
                                      className="w-full px-3 py-2 bg-white border border-indigo-200 rounded-lg text-sm text-indigo-950 focus:border-indigo-500 outline-none"
                                    />
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Request Body */}
                          {hasBody && (
                            <div>
                              <p className="text-xs font-bold text-indigo-800/60 uppercase tracking-wider mb-2">
                                Request Body
                              </p>
                              <textarea
                                placeholder='{"key": "value"}'
                                value={
                                  bodyValues[key] ||
                                  JSON.stringify(endpoint.body, null, 2)
                                }
                                onChange={(e) =>
                                  setBodyValues({
                                    ...bodyValues,
                                    [key]: e.target.value,
                                  })
                                }
                                className="w-full h-32 px-3 py-2 bg-white border border-indigo-200 rounded-lg text-sm font-mono text-indigo-950 focus:border-indigo-500 outline-none resize-none"
                              />
                            </div>
                          )}

                          {/* Execute Button */}
                          <div className="flex items-center justify-between pt-2">
                            <div className="flex items-center gap-2 text-sm text-indigo-700">
                              <Terminal size={16} />
                              <span>
                                GET http://localhost:3000{endpoint.path}
                              </span>
                            </div>
                            <button
                              onClick={() =>
                                executeRequest(module.name, endpoint)
                              }
                              disabled={
                                executing === key || (endpoint.auth && !token)
                              }
                              className="px-6 py-2.5 bg-emerald-500 text-white rounded-lg font-bold hover:bg-emerald-600 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                              {executing === key ? (
                                <>
                                  <Loader2 size={16} className="animate-spin" />
                                  Executing...
                                </>
                              ) : (
                                <>
                                  <Play size={16} />
                                  Send Request
                                </>
                              )}
                            </button>
                          </div>

                          {/* Response */}
                          {response && (
                            <div className="pt-4 border-t border-indigo-100">
                              <div className="flex items-center justify-between mb-2">
                                <p className="text-xs font-bold text-indigo-800/60 uppercase tracking-wider">
                                  Response
                                </p>
                                <span
                                  className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(response.status)}`}
                                >
                                  {response.status} {response.statusText}
                                </span>
                              </div>
                              <pre className="bg-indigo-950 text-indigo-100 p-4 rounded-xl text-sm font-mono overflow-x-auto max-h-64">
                                {JSON.stringify(response.data, null, 2)}
                              </pre>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Collapsed Example */}
                      {!isExpanded && (
                        <div className="mt-4">
                          <p className="text-xs font-bold text-indigo-800/60 uppercase tracking-wider mb-2">
                            Example Response
                          </p>
                          <pre className="bg-indigo-50 text-indigo-800 p-4 rounded-xl text-sm font-mono overflow-x-auto border border-indigo-100">
                            {JSON.stringify(endpoint.response, null, 2)}
                          </pre>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="text-center py-8 text-indigo-400">
        <p className="font-medium">Learning Management System API</p>
        <p className="text-sm mt-1">Version 1.0.0</p>
      </div>
    </div>
  );
};

export default ApiDocs;
