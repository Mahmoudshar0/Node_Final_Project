import { useState, useEffect } from 'react';
import { getAllCourses } from '../api/course';
import CourseCard from '../components/CourseCard';
import { Search, Loader2, Sparkles, BookOpen, Trophy } from 'lucide-react';
import toast from 'react-hot-toast';

const SkeletonCard = () => (
  <div className="bg-white rounded-2xl border-2 border-indigo-100 overflow-hidden animate-pulse">
    <div className="bg-indigo-50 h-48 flex items-center justify-center">
      <div className="w-16 h-16 bg-indigo-100 rounded-full"></div>
    </div>
    <div className="p-6 space-y-4">
      <div className="h-6 bg-indigo-100 rounded w-3/4"></div>
      <div className="h-4 bg-indigo-50 rounded w-full"></div>
      <div className="h-4 bg-indigo-50 rounded w-2/3"></div>
      <div className="flex justify-between items-center pt-4">
        <div className="h-5 w-20 bg-indigo-50 rounded"></div>
        <div className="h-6 w-14 bg-indigo-50 rounded-full"></div>
      </div>
      <div className="h-10 bg-indigo-100 rounded-xl w-full mt-2"></div>
    </div>
  </div>
);

const Home = () => {
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    const filtered = courses.filter(course => 
      course.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.courseDescription.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCourses(filtered);
  }, [searchTerm, courses]);

  const fetchCourses = async () => {
    try {
      const data = await getAllCourses();
      setCourses(data.courses || []);
      setFilteredCourses(data.courses || []);
    } catch (error) {
      toast.error('Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-16 pb-10">
      {/* Hero Section */}
      <section className="text-center max-w-4xl mx-auto pt-10">
        <h1 className="text-5xl md:text-6xl font-bold text-indigo-950 tracking-tight mb-6">
          Master New Skills with <span className="text-indigo-600">EduPlatform</span>
        </h1>
        <p className="text-xl text-indigo-800/80 mb-10 max-w-2xl mx-auto leading-relaxed">
          Unlock your potential with expert-led courses. Simple, professional, and designed for your success.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-12 text-indigo-900 font-medium">
          <div className="flex items-center gap-2">
            <Sparkles className="text-green-500" size={20} />
            <span>Expert Instructors</span>
          </div>
          <div className="flex items-center gap-2">
            <BookOpen className="text-green-500" size={20} />
            <span>Flexible Learning</span>
          </div>
          <div className="flex items-center gap-2">
            <Trophy className="text-green-500" size={20} />
            <span>Earn Certificates</span>
          </div>
        </div>

        {/* Search */}
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-400" size={24} />
          <input
            type="text"
            placeholder="What do you want to learn today?"
            className="w-full pl-12 pr-6 py-4 text-lg bg-white border-2 border-indigo-100 rounded-xl focus:border-indigo-600 outline-none transition-colors duration-200 placeholder:text-indigo-300 text-indigo-900 shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </section>

      {/* Courses Section */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-indigo-950">Featured Courses</h2>
          {!loading && (
            <span className="text-indigo-500 font-medium">{filteredCourses.length} courses</span>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredCourses.map(course => (
              <CourseCard key={course._id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-2xl border-2 border-dashed border-indigo-100">
            <p className="text-indigo-400 text-xl font-medium mb-2">No courses found matching your search.</p>
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')}
                className="text-indigo-600 hover:text-indigo-800 font-semibold underline"
              >
                Clear search
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
