import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getAllCourses, deleteCourse, createCourse } from "../api/course";
import {
  getTeacherStats,
  getAdminStats as getEnrollmentAdminStats,
} from "../api/enrollment";
import {
  getCourseRatings,
  getAdminStats as getRateAdminStats,
} from "../api/rate";
import {
  Plus,
  Trash2,
  Edit,
  BookOpen,
  Users,
  Star,
  Loader2,
} from "lucide-react";
import toast from "react-hot-toast";

const Dashboard = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [stats, setStats] = useState({
    totalStudents: 0,
    avgRating: 0,
    totalCourses: 0,
  });
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newCourse, setNewCourse] = useState({
    courseName: "",
    courseDescription: "",
  });
  const [actionLoading, setActionLoading] = useState(false);

  const fetchData = async () => {
    try {
      const coursesData = await getAllCourses();

      const userCourses =
        user.role === "admin"
          ? coursesData.courses
          : coursesData.courses.filter((c) => c.createdBy?._id === user._id);
      setCourses(userCourses || []);

      if (user.role === "admin") {
        const [enrollmentStats, rateStats] = await Promise.all([
          getEnrollmentAdminStats(),
          getRateAdminStats(),
        ]);
        setStats({
          totalStudents: enrollmentStats.totalEnrollments || 0,
          totalCourses: enrollmentStats.totalCourses || 0,
          avgRating: rateStats.avgRate || 0,
        });
      } else {
        const statsData = await getTeacherStats();
        setStats({
          totalStudents: statsData.totalStudents || 0,
          avgRating: 0,
          totalCourses: userCourses.length,
        });

        let totalRating = 0;
        let ratedCourses = 0;

        for (const course of userCourses) {
          try {
            const ratingData = await getCourseRatings(course._id);
            if (ratingData.stats?.avgRate > 0) {
              totalRating += ratingData.stats.avgRate;
              ratedCourses++;
            }
          } catch (e) {
            /* ignore */
          }
        }

        setStats((prev) => ({
          ...prev,
          avgRating:
            ratedCourses > 0 ? (totalRating / ratedCourses).toFixed(1) : 0,
        }));
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      await createCourse(newCourse);
      toast.success("Course created successfully!");
      setShowModal(false);
      setNewCourse({ courseName: "", courseDescription: "" });
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create course");
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteCourse = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this course? All related lessons will be deleted.",
      )
    )
      return;
    try {
      await deleteCourse(id);
      setCourses(courses.filter((c) => c._id !== id));
      toast.success("Course deleted");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete course");
    }
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold text-indigo-950 capitalize tracking-tight mb-2">
            {user.role} Dashboard
          </h1>
          <p className="text-indigo-800/70 text-lg">
            Manage your courses and platform content
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-indigo-600 text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition-all duration-200 flex items-center gap-2 active:scale-95 whitespace-nowrap shadow-lg shadow-indigo-200"
        >
          <Plus size={20} /> Create New Course
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border-2 border-indigo-100 flex items-center gap-5 hover:border-indigo-300 hover:shadow-lg transition-all duration-300">
          <div className="bg-indigo-50 p-4 rounded-xl text-indigo-600 border border-indigo-100">
            <BookOpen size={28} />
          </div>
          <div>
            <p className="text-sm text-indigo-800/60 font-semibold uppercase tracking-wider mb-1">
              {user.role === "admin" ? "Total Courses" : "Your Courses"}
            </p>
            <p className="text-3xl font-bold text-indigo-950">
              {user.role === "admin" ? stats.totalCourses : courses.length}
            </p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border-2 border-indigo-100 flex items-center gap-5 hover:border-indigo-300 hover:shadow-lg transition-all duration-300">
          <div className="bg-indigo-50 p-4 rounded-xl text-indigo-600 border border-indigo-100">
            <Users size={28} />
          </div>
          <div>
            <p className="text-sm text-indigo-800/60 font-semibold uppercase tracking-wider mb-1">
              {user.role === "admin" ? "Total Enrollments" : "Total Students"}
            </p>
            <p className="text-3xl font-bold text-indigo-950">
              {stats.totalStudents}
            </p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border-2 border-indigo-100 flex items-center gap-5 hover:border-indigo-300 hover:shadow-lg transition-all duration-300">
          <div className="bg-indigo-50 p-4 rounded-xl text-indigo-600 border border-indigo-100">
            <Star size={28} />
          </div>
          <div>
            <p className="text-sm text-indigo-800/60 font-semibold uppercase tracking-wider mb-1">
              Avg Rating
            </p>
            <p className="text-3xl font-bold text-indigo-950 flex items-center gap-1">
              {stats.avgRating > 0 ? stats.avgRating : "--"}
              {stats.avgRating > 0 && (
                <span className="text-lg text-indigo-400">/5</span>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Courses Table */}
      <div className="bg-white rounded-2xl border-2 border-indigo-100 overflow-hidden shadow-sm">
        <div className="px-8 py-6 border-b-2 border-indigo-50 bg-indigo-50/50">
          <h2 className="text-xl font-bold text-indigo-950">Managed Courses</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-indigo-50/50 border-b-2 border-indigo-100">
              <tr>
                <th className="px-8 py-5 text-xs font-bold text-indigo-800 uppercase tracking-wider">
                  Course Name
                </th>
                <th className="px-8 py-5 text-xs font-bold text-indigo-800 uppercase tracking-wider">
                  Students
                </th>
                <th className="px-8 py-5 text-xs font-bold text-indigo-800 uppercase tracking-wider">
                  Rating
                </th>
                <th className="px-8 py-5 text-xs font-bold text-indigo-800 uppercase tracking-wider">
                  Created
                </th>
                <th className="px-8 py-5 text-xs font-bold text-indigo-800 uppercase tracking-wider text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-indigo-50">
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-8 py-16 text-center">
                    <Loader2
                      className="animate-spin text-indigo-600 mx-auto"
                      size={40}
                    />
                  </td>
                </tr>
              ) : courses.length > 0 ? (
                courses.map((course) => (
                  <tr
                    key={course._id}
                    className="hover:bg-indigo-50/50 transition-colors duration-200 group"
                  >
                    <td className="px-8 py-6">
                      <div className="font-bold text-indigo-950 text-lg mb-1">
                        {course.courseName}
                      </div>
                      <div className="text-sm text-indigo-800/60 line-clamp-1">
                        {course.courseDescription}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <CourseStat statType="enrollment" courseId={course._id} />
                    </td>
                    <td className="px-8 py-6">
                      <CourseStat statType="rating" courseId={course._id} />
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-sm text-indigo-800/60">
                        {new Date(course.createdAt).toLocaleDateString(
                          "en-US",
                          {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          },
                        )}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <button
                          className="p-2.5 text-indigo-600 hover:bg-indigo-100 rounded-xl transition-colors duration-200"
                          title="Edit Course"
                        >
                          <Edit size={20} />
                        </button>
                        <button
                          onClick={() => handleDeleteCourse(course._id)}
                          className="p-2.5 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors duration-200"
                          title="Delete Course"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-8 py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <BookOpen size={48} className="text-indigo-300" />
                      <p className="text-indigo-400 font-medium text-lg">
                        You haven't created any courses yet.
                      </p>
                      <button
                        onClick={() => setShowModal(true)}
                        className="text-indigo-600 hover:text-indigo-800 font-semibold underline"
                      >
                        Create your first course
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-indigo-950/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-all duration-300">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl transform transition-all duration-300">
            <h2 className="text-3xl font-bold text-indigo-950 mb-8">
              Create New Course
            </h2>
            <form onSubmit={handleCreateCourse} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-indigo-950 mb-2">
                  Course Name
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-5 py-3.5 bg-indigo-50 border-2 border-indigo-100 rounded-xl focus:bg-white focus:border-indigo-500 outline-none transition-all duration-200 text-indigo-950 font-medium placeholder:text-indigo-400"
                  placeholder="e.g. Master React in 30 Days"
                  value={newCourse.courseName}
                  onChange={(e) =>
                    setNewCourse({ ...newCourse, courseName: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-indigo-950 mb-2">
                  Description
                </label>
                <textarea
                  required
                  className="w-full px-5 py-3.5 bg-indigo-50 border-2 border-indigo-100 rounded-xl focus:bg-white focus:border-indigo-500 outline-none transition-all duration-200 text-indigo-950 font-medium h-36 resize-none placeholder:text-indigo-400"
                  placeholder="What will students learn?"
                  value={newCourse.courseDescription}
                  onChange={(e) =>
                    setNewCourse({
                      ...newCourse,
                      courseDescription: e.target.value,
                    })
                  }
                ></textarea>
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-6 py-4 border-2 border-indigo-200 rounded-xl font-bold text-indigo-700 hover:bg-indigo-50 transition-colors duration-200 active:scale-95"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="flex-1 bg-indigo-600 text-white px-6 py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:active:scale-100 shadow-lg shadow-indigo-200"
                >
                  {actionLoading ? "Creating..." : "Create Course"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

function CourseStat({ statType, courseId }) {
  const [count, setCount] = useState("--");
  const [rating, setRating] = useState("--");

  useEffect(() => {
    if (statType === "enrollment") {
      import("../api/enrollment").then(({ getCourseEnrollments }) => {
        getCourseEnrollments(courseId)
          .then((data) => setCount(data.enrollments?.length || 0))
          .catch(() => setCount(0));
      });
    } else if (statType === "rating") {
      import("../api/rate").then(({ getCourseRatings }) => {
        getCourseRatings(courseId)
          .then((data) =>
            setRating(
              data.stats?.avgRate ? data.stats.avgRate.toFixed(1) : "--",
            ),
          )
          .catch(() => setRating("--"));
      });
    }
  }, [courseId, statType]);

  if (statType === "enrollment") {
    return <span className="text-indigo-950 font-semibold">{count}</span>;
  } else if (statType === "rating") {
    return (
      <span className="flex items-center gap-1 text-indigo-950 font-semibold">
        {rating !== "--" && (
          <Star size={14} className="text-yellow-500" fill="currentColor" />
        )}
        {rating}
      </span>
    );
  }
  return null;
}

export default Dashboard;
