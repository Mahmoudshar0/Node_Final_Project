import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getLessonById } from "../api/lesson";
import {
  getLessonComments,
  createComment,
  deleteComment,
} from "../api/comment";
import { useAuth } from "../context/AuthContext";
import {
  PlayCircle,
  Send,
  Trash2,
  ArrowLeft,
  Loader2,
  MessageSquare,
} from "lucide-react";
import toast from "react-hot-toast";

const LessonViewer = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [commentLoading, setCommentLoading] = useState(false);

  useEffect(() => {
    fetchLessonData();
  }, [id]);

  const fetchLessonData = async () => {
    try {
      const lessonData = await getLessonById(id);
      setLesson(lessonData.lesson);

      const commentData = await getLessonComments(id);
      setComments(commentData.comments || []);
    } catch (error) {
      toast.error("Failed to load lesson");
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  const handlePostComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setCommentLoading(true);
    try {
      const data = await createComment({
        lessonId: id,
        commentContent: newComment,
      });
      setComments([data.comment, ...comments]);
      setNewComment("");
      toast.success("Comment posted!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to post comment");
    } finally {
      setCommentLoading(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Delete this comment?")) return;
    try {
      await deleteComment(commentId);
      setComments(comments.filter((c) => c._id !== commentId));
      toast.success("Comment deleted");
    } catch (error) {
      toast.error("Failed to delete comment");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="animate-spin text-indigo-600" size={48} />
      </div>
    );
  }

  if (!lesson) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        to={`/course/${lesson.courseId._id}`}
        className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-bold mb-6 group"
      >
        <ArrowLeft
          size={20}
          className="group-hover:-translate-x-1 transition-transform"
        />
        Back to Course
      </Link>

      {/* Lesson Content Card */}
      <div className="bg-white rounded-2xl border-2 border-indigo-100 overflow-hidden mb-8 shadow-sm">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-indigo-100 p-3 rounded-xl text-indigo-600">
              <PlayCircle size={28} />
            </div>
            <span className="text-sm text-indigo-800/60 font-medium uppercase tracking-wider">
              Lesson Content
            </span>
          </div>
          <h1 className="text-3xl font-bold text-indigo-950 mb-6">
            {lesson.lessonName}
          </h1>
          <div className="prose max-w-none text-indigo-800/80 leading-relaxed min-h-[200px] bg-indigo-50/50 p-6 rounded-xl border border-indigo-100">
            {lesson.lessonContent}
          </div>
        </div>
      </div>

      {/* Comments Section */}
      <div className="bg-white rounded-2xl border-2 border-indigo-100 overflow-hidden shadow-sm">
        <div className="px-8 py-6 border-b-2 border-indigo-50 bg-indigo-50/50 flex items-center gap-2">
          <MessageSquare className="text-indigo-600" size={22} />
          <h2 className="text-xl font-bold text-indigo-950">
            Discussion ({comments.length})
          </h2>
        </div>

        <div className="p-8">
          <form onSubmit={handlePostComment} className="mb-10">
            <div className="flex gap-4">
              <div className="flex-grow">
                <textarea
                  className="w-full px-5 py-3.5 bg-indigo-50 border-2 border-indigo-100 rounded-xl focus:bg-white focus:border-indigo-500 outline-none transition resize-none h-24 text-indigo-950 placeholder:text-indigo-400 font-medium"
                  placeholder="Share your thoughts or ask a question..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  disabled={commentLoading}
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={commentLoading || !newComment.trim()}
                className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition self-end flex items-center gap-2 disabled:opacity-50 shadow-lg shadow-indigo-200"
              >
                Post <Send size={18} />
              </button>
            </div>
          </form>

          <div className="space-y-4">
            {comments.length > 0 ? (
              comments.map((comment) => (
                <div
                  key={comment._id}
                  className="flex gap-4 p-5 bg-indigo-50/50 rounded-xl border border-indigo-100 hover:bg-indigo-100/50 transition-colors"
                >
                  <div className="bg-indigo-600 text-white w-11 h-11 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    {comment.createdBy?.userName?.[0].toUpperCase() || "?"}
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-indigo-950">
                        {comment.createdBy?.userName || "Deleted User"}
                      </h4>
                      <span className="text-xs text-indigo-800/50">
                        {new Date(comment.createdAt).toLocaleDateString(
                          "en-US",
                          { month: "short", day: "numeric", year: "numeric" },
                        )}
                      </span>
                    </div>
                    <p className="text-indigo-800/70 leading-relaxed">
                      {comment.commentContent}
                    </p>
                    {(user?._id === comment.createdBy?._id ||
                      user?.role === "admin") && (
                      <button
                        onClick={() => handleDeleteComment(comment._id)}
                        className="mt-3 text-rose-500 hover:text-rose-700 text-sm flex items-center gap-1.5 font-medium transition-colors"
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-indigo-400 italic">
                No comments yet. Be the first to start the discussion!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonViewer;
