import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getCourseById } from "../api/course";
import { getCourseLessons } from "../api/lesson";
import { enrollInCourse, getMyEnrolledCourses } from "../api/enrollment";
import { useAuth } from "../context/AuthContext";
import { BookOpen, User, Star, PlayCircle, Lock, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

const CourseDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [enrollLoading, setEnrollLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, [id, user]);

  const fetchData = async () => {
    try {
      const courseData = await getCourseById(id);
      setCourse(courseData.course);

      const lessonData = await getCourseLessons(id);
      setLessons(lessonData.lessons || []);

      if (user) {
        const enrollData = await getMyEnrolledCourses();
        const enrolled = enrollData.enrollments.some(
          (e) => e.courseId._id === id,
        );
        setIsEnrolled(
          enrolled || user.role === "teacher" || user.role === "admin",
        );
      }
    } catch (error) {
      toast.error("Failed to load course details");
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async () => {
    if (!user) {
      navigate("/login");
      return;
    }
    setEnrollLoading(true);
    try {
      await enrollInCourse(id);
      toast.success("Successfully enrolled!");
      setIsEnrolled(true);
    } catch (error) {
      toast.error(error.response?.data?.message || "Enrollment failed");
    } finally {
      setEnrollLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="animate-spin text-indigo-600" size={48} />
      </div>
    );
  }

  if (!course)
    return (
      <div className="text-center text-indigo-400 font-medium">
        Course not found
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto">
      {/* Course Header Card */}
      <div className="bg-white rounded-2xl border-2 border-indigo-100 overflow-hidden mb-8 shadow-sm">
        <div className="md:flex">
          <div className="md:w-1/3 bg-indigo-50 flex items-center justify-center text-indigo-300 p-12 border-b md:border-b-0 md:border-r border-indigo-100">
            <BookOpen size={100} />
          </div>
          <div className="md:w-2/3 p-8">
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-3xl font-bold text-indigo-950">
                {course.courseName}
              </h1>
              <div className="flex items-center gap-1.5 bg-yellow-50 px-3 py-1.5 rounded-full text-yellow-600 font-bold text-lg border border-yellow-200">
                <Star size={20} fill="currentColor" />
                <span>{course.avgRate || "New"}</span>
              </div>
            </div>

            <p className="text-indigo-800/70 text-lg mb-6 leading-relaxed">
              {course.courseDescription}
            </p>

            <div className="flex items-center gap-6 mb-8">
              <div className="flex items-center gap-2 bg-indigo-50 px-4 py-2 rounded-full border border-indigo-100">
                <User size={20} className="text-indigo-500" />
                <span className="font-medium text-indigo-800">
                  {course.createdBy?.userName || "Instructor"}
                </span>
              </div>
              <div className="flex items-center gap-2 bg-indigo-50 px-4 py-2 rounded-full border border-indigo-100">
                <PlayCircle size={20} className="text-indigo-500" />
                <span className="font-medium text-indigo-800">
                  {lessons.length} Lessons
                </span>
              </div>
            </div>

            {isEnrolled ? (
              <div className="bg-emerald-50 text-emerald-600 px-6 py-3 rounded-xl font-bold inline-flex items-center gap-2 border border-emerald-200">
                <PlayCircle size={20} />
                You are enrolled in this course
              </div>
            ) : (
              <button
                onClick={handleEnroll}
                disabled={enrollLoading}
                className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all duration-200 shadow-lg shadow-indigo-200 active:scale-95 disabled:opacity-50"
              >
                {enrollLoading ? "Enrolling..." : "Enroll Now"}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Lessons Section */}
      <div className="bg-white rounded-2xl border-2 border-indigo-100 overflow-hidden shadow-sm">
        <div className="px-8 py-6 border-b-2 border-indigo-50 bg-indigo-50/50">
          <h2 className="text-2xl font-bold text-indigo-950">
            Course Curriculum
          </h2>
        </div>
        <div className="divide-y divide-indigo-50">
          {lessons.length > 0 ? (
            lessons.map((lesson, index) => (
              <div
                key={lesson._id}
                className="p-6 hover:bg-indigo-50/50 transition-colors duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center font-bold text-lg group-hover:bg-indigo-100 group-hover:border-indigo-200 transition-colors">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-indigo-950 group-hover:text-indigo-700 transition-colors">
                      {lesson.lessonName}
                    </h3>
                    <p className="text-sm text-indigo-800/50">
                      Lesson {index + 1}
                    </p>
                  </div>
                </div>
                {isEnrolled ? (
                  <Link
                    to={`/lesson/${lesson._id}`}
                    className="text-indigo-600 hover:text-white hover:bg-indigo-600 font-bold flex items-center gap-1.5 bg-indigo-50 px-4 py-2 rounded-lg border border-indigo-100 hover:border-indigo-600 transition-all"
                  >
                    Watch <PlayCircle size={18} />
                  </Link>
                ) : (
                  <div className="text-indigo-400 flex items-center gap-1.5 bg-indigo-50 px-4 py-2 rounded-lg border border-indigo-100 cursor-not-allowed">
                    Locked <Lock size={18} />
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="p-12 text-center text-indigo-400 font-medium">
              No lessons have been added to this course yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
