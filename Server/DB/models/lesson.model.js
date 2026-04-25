import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema({
  lessonName: {
    type: String,
    required: [true, "lesson name must be found"],
    minLength: [3, "lesson name must be at least 3 characters long!"],
  },
  lessonContent: {
    type: String,
    required: [true, "lesson content must be found"],
    minLength: [10, "lesson description must be at least 3 characters long!"],
  },
  order: Number,
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: [true, "course must be found"],
  },
}, { timestamps: true });

const Lesson = mongoose.models.Lesson || mongoose.model("Lesson", lessonSchema)
export default Lesson;