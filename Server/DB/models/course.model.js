import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    courseName: {
      type: String,
      required: [true, "course name must be found"],
      minLength: [3, "course name must be at least 3 characters long!"],
    },
    courseDescription: {
      type: String,
      required: [true, "course description must be found"],
      minLength: [10, "course description must be at least 3 characters long!"],
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "created by must be found"],
    },
  },
  { timestamps: true },
);

const Course = mongoose.models.Course || mongoose.model("Course", courseSchema);
export default Course;
