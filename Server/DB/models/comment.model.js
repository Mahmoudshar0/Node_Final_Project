import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    commentContent: {
      type: String,
      required: [true, "comment content must be found"],
      minLength: [3, "comment content must be at least 3 characters long!"],
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "created by must be found"],
    },
    lessonId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lesson",
      required: [true, "lesson must be found"],
    },
  },
  { timestamps: true },
);

const Comment =
  mongoose.models.Comment || mongoose.model("Comment", commentSchema);
export default Comment;
