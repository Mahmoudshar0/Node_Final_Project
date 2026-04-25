import Comment from "../../DB/models/comment.model.js";
import Lesson from "../../DB/models/lesson.model.js";
import asyncHandler from "../../error/asyncHandler.js";
import HttpError from "../../error/HTTPError.js";

// Add Comment
export const addComment = asyncHandler(async (req, res, next) => {
  const { commentContent, lessonId } = req.body;

  // Check if lesson exists
  const lesson = await Lesson.findById(lessonId);
  if (!lesson) throw new HttpError("Lesson not found", 404);

  const comment = await Comment.create({
    commentContent,
    lessonId,
    createdBy: req.user.userId,
  });

  res.status(201).json({ message: "Comment added successfully", comment });
});

// Get All Comments for a Lesson
export const getLessonComments = asyncHandler(async (req, res, next) => {
  const { lessonId } = req.params;
  const comments = await Comment.find({ lessonId })
    .populate("createdBy", "userName email")
    .sort({ createdAt: -1 });
  res.status(200).json({ comments });
});

// Update Comment
export const updateComment = asyncHandler(async (req, res, next) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) throw new HttpError("Comment not found", 404);

  // Check if user is the owner
  if (comment.createdBy.toString() !== req.user.userId) {
    throw new HttpError("You are not authorized to update this comment", 403);
  }

  const updatedComment = await Comment.findByIdAndUpdate(
    req.params.id,
    { commentContent: req.body.commentContent },
    { returnDocument: "after" }
  );

  res.status(200).json({ message: "Comment updated successfully", updatedComment });
});

// Delete Comment
export const deleteComment = asyncHandler(async (req, res, next) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) throw new HttpError("Comment not found", 404);

  // Check if user is the owner or admin
  if (comment.createdBy.toString() !== req.user.userId && req.user.role !== "admin") {
    throw new HttpError("You are not authorized to delete this comment", 403);
  }

  await Comment.findByIdAndDelete(req.params.id);
  res.status(200).json({ message: "Comment deleted successfully" });
});
