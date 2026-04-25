import { useState, useEffect } from 'react';
import { getMyEnrolledCourses } from '../api/enrollment';
import CourseCard from '../components/CourseCard';
import { BookOpen, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const MyCourses = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyCourses();
  }, []);

  const fetchMyCourses = async () => {
    try {
      const data = await getMyEnrolledCourses();
      setEnrollments(data.enrollments || []);
    } catch (error) {
      toast.error('Failed to load your courses');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-gray-800 flex items-center gap-2">
        <BookOpen className="text-blue-600" size={32} />
        My Enrolled Courses
      </h1>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="animate-spin text-blue-600" size={48} />
        </div>
      ) : enrollments.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {enrollments.map(enrollment => (
            <CourseCard key={enrollment._id} course={enrollment.courseId} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-500">
            <BookOpen size={40} />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">No courses yet</h3>
          <p className="text-gray-500 mb-8">Explore our catalog and start learning today!</p>
          <a 
            href="/"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition"
          >
            Browse Courses
          </a>
        </div>
      )}
    </div>
  );
};

export default MyCourses;
