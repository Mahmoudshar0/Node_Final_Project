import mongoose from "mongoose";

const rateSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "user id must be found"],
  },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: [true, "course id must be found"],
  },
  rate: {
    type: Number,
    required: [true, "rate must be found"],
    min: [0, "rate must be at least 0"],
    max: [5, "rate must be at most 5"],
  },
}, { timestamps: true })

const Rate = mongoose.models.Rate || mongoose.model("Rate", rateSchema);
export default Rate;
