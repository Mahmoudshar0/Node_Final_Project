import { Link } from 'react-router-dom';
import { Book, User, Star } from 'lucide-react';

const CourseCard = ({ course }) => {
  return (
    <div className="bg-white rounded-2xl border-2 border-indigo-100 overflow-hidden hover:border-indigo-300 transition-colors duration-300 flex flex-col group cursor-pointer">
      <div className="bg-indigo-50 h-48 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-100 transition-colors duration-300">
        <Book size={64} className="group-hover:scale-110 transition-transform duration-300 ease-out" />
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-indigo-950 mb-3 line-clamp-2 leading-snug">{course.courseName}</h3>
        <p className="text-indigo-800/70 text-sm mb-6 line-clamp-2 leading-relaxed">{course.courseDescription}</p>
        
        <div className="flex items-center justify-between mt-auto mb-6">
          <div className="flex items-center gap-2 text-indigo-600 text-sm font-medium">
            <div className="bg-indigo-50 p-1.5 rounded-full text-indigo-500">
              <User size={14} />
            </div>
            <span>{course.createdBy?.userName || 'Instructor'}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-green-50 px-2.5 py-1 rounded-full text-green-600 font-bold text-sm border border-green-100">
            <Star size={14} fill="currentColor" />
            <span>{course.avgRate || 'New'}</span>
          </div>
        </div>
        
        <Link 
          to={`/course/${course._id}`}
          className="block w-full text-center bg-indigo-50 text-indigo-700 py-3 rounded-xl font-semibold hover:bg-indigo-600 hover:text-white transition-all duration-200 active:scale-[0.98]"
        >
          View Course
        </Link>
      </div>
    </div>
  );
};

export default CourseCard;
