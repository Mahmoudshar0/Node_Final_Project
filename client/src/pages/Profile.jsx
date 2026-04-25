import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getMyEnrolledCourses, unenrollFromCourse } from '../api/enrollment';
import { getAllCourses } from '../api/course';
import { rateCourse, getCourseRatings } from '../api/rate';
import { User, Mail, Shield, BookOpen, Star, Trash2, Loader2, PlayCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user } = useAuth();
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [createdCourses, setCreatedCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ratingModal, setRatingModal] = useState({ show: false, course: null, rating: 5 });
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const enrolledData = await getMyEnrolledCourses();
      setEnrolledCourses(enrolledData.enrollments || []);

      if (user?.role === 'teacher' || user?.role === 'admin') {
        const allCoursesData = await getAllCourses();
        const myCourses = allCoursesData.courses?.filter(c => c.createdBy?._id === user._id) || [];
        setCreatedCourses(myCourses);
      }
    } catch (error) {
      toast.error('Failed to load profile data');
    } finally {
      setLoading(false);
    }
  };

  const handleUnenroll = async (courseId) => {
    if (!window.confirm('Are you sure you want to unenroll from this course?')) return;
    setActionLoading(true);
    try {
      await unenrollFromCourse(courseId);
      setEnrolledCourses(enrolledCourses.filter(e => e.courseId._id !== courseId));
      toast.success('Unenrolled successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to unenroll');
    } finally {
      setActionLoading(false);
    }
  };

  const handleOpenRating = (course) => {
    setRatingModal({ show: true, course, rating: 5 });
  };

  const handleSubmitRating = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      await rateCourse({
        courseId: ratingModal.course._id,
        rate: ratingModal.rating
      });
      toast.success('Rating submitted!');
      setRatingModal({ show: false, course: null, rating: 5 });
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit rating');
    } finally {
      setActionLoading(false);
    }
  };

  if (!user) return null;

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="animate-spin text-indigo-600" size={48} />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      {/* Profile Card */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border-2 border-indigo-100">
        <div className="bg-indigo-600 h-32"></div>
        <div className="px-8 pb-8">
          <div className="relative -mt-16 mb-6">
            <div className="bg-white p-2 rounded-full inline-block shadow-lg border-4 border-white">
              <div className="bg-indigo-100 h-28 w-28 rounded-full flex items-center justify-center text-indigo-600">
                <User size={56} />
              </div>
            </div>
          </div>

          <div className="grid gap-5">
            <div className="flex items-center gap-4 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
              <User className="text-indigo-600" size={24} />
              <div>
                <p className="text-sm text-indigo-800/60 font-medium">Username</p>
                <p className="text-lg font-bold text-indigo-950">{user.userName}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
              <Mail className="text-indigo-600" size={24} />
              <div>
                <p className="text-sm text-indigo-800/60 font-medium">Email Address</p>
                <p className="text-lg font-bold text-indigo-950">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
              <Shield className="text-indigo-600" size={24} />
              <div>
                <p className="text-sm text-indigo-800/60 font-medium">Role</p>
                <p className="text-lg font-bold text-indigo-950 capitalize">{user.role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enrolled Courses */}
      {enrolledCourses.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border-2 border-indigo-100">
          <div className="px-8 py-6 border-b-2 border-indigo-50 bg-indigo-50/50">
            <h2 className="text-2xl font-bold text-indigo-950 flex items-center gap-3">
              <BookOpen className="text-indigo-600" size={28} />
              My Enrolled Courses ({enrolledCourses.length})
            </h2>
          </div>
          <div className="divide-y divide-indigo-50">
            {enrolledCourses.map((enrollment) => (
              <div key={enrollment._id} className="p-6 hover:bg-indigo-50/30 transition-colors flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-indigo-100 p-3 rounded-xl text-indigo-600">
                    <BookOpen size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-indigo-950 text-lg">{enrollment.courseId?.courseName}</h3>
                    <p className="text-sm text-indigo-800/60 line-clamp-1">{enrollment.courseId?.courseDescription}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleOpenRating(enrollment.courseId)}
                    className="flex items-center gap-2 px-4 py-2 text-yellow-600 bg-yellow-50 hover:bg-yellow-100 rounded-xl border border-yellow-200 font-semibold transition-colors"
                  >
                    <Star size={18} /> Rate
                  </button>
                  <button
                    onClick={() => handleUnenroll(enrollment.courseId._id)}
                    disabled={actionLoading}
                    className="flex items-center gap-2 px-4 py-2 text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-xl border border-rose-200 font-semibold transition-colors disabled:opacity-50"
                  >
                    <Trash2 size={18} /> Unenroll
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Created Courses (for teachers/admins) */}
      {createdCourses.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border-2 border-indigo-100">
          <div className="px-8 py-6 border-b-2 border-indigo-50 bg-indigo-50/50">
            <h2 className="text-2xl font-bold text-indigo-950 flex items-center gap-3">
              <PlayCircle className="text-indigo-600" size={28} />
              My Created Courses ({createdCourses.length})
            </h2>
          </div>
          <div className="divide-y divide-indigo-50">
            {createdCourses.map((course) => (
              <div key={course._id} className="p-6 hover:bg-indigo-50/30 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-indigo-100 p-3 rounded-xl text-indigo-600">
                      <PlayCircle size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-indigo-950 text-lg">{course.courseName}</h3>
                      <p className="text-sm text-indigo-800/60">{course.courseDescription}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 px-3 py-1.5 bg-yellow-50 text-yellow-600 rounded-full border border-yellow-200 font-semibold">
                      <Star size={16} fill="currentColor" /> {course.avgRate || 'New'}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {enrolledCourses.length === 0 && createdCourses.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl border-2 border-dashed border-indigo-100">
          <BookOpen size={64} className="mx-auto text-indigo-300 mb-4" />
          <p className="text-indigo-400 text-xl font-medium">You haven't enrolled in any courses yet.</p>
          <p className="text-indigo-400/70 mt-2">Start exploring courses to begin learning!</p>
        </div>
      )}

      {/* Rating Modal */}
      {ratingModal.show && (
        <div className="fixed inset-0 bg-indigo-950/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <h3 className="text-2xl font-bold text-indigo-950 mb-2">Rate this Course</h3>
            <p className="text-indigo-800/60 mb-6">{ratingModal.course?.courseName}</p>
            <form onSubmit={handleSubmitRating}>
              <div className="mb-6">
                <label className="block text-sm font-bold text-indigo-950 mb-3">Your Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRatingModal({ ...ratingModal, rating: star })}
                      className="p-2 hover:scale-110 transition-transform"
                    >
                      <Star
                        size={36}
                        className={star <= ratingModal.rating ? 'text-yellow-500' : 'text-indigo-200'}
                        fill={star <= ratingModal.rating ? 'currentColor' : 'none'}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setRatingModal({ show: false, course: null, rating: 5 })}
                  className="flex-1 px-6 py-3 border-2 border-indigo-200 rounded-xl font-bold text-indigo-700 hover:bg-indigo-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors disabled:opacity-50 shadow-lg shadow-indigo-200"
                >
                  {actionLoading ? 'Submitting...' : 'Submit Rating'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;