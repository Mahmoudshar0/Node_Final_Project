import Enrollment from "../../DB/models/enrollment.model.js";
import Course from "../../DB/models/course.model.js";
import asyncHandler from "../../error/asyncHandler.js";
import HttpError from "../../error/HTTPError.js";
import mongoose from "mongoose";

export const enrollInCourse = asyncHandler(async (req, res, next) => {
  const { courseId } = req.body;
  const userId = req.user.userId;

  const course = await Course.findById(courseId);
  if (!course) throw new HttpError("Course not found", 404);

  const existingEnrollment = await Enrollment.findOne({ userId, courseId });
  if (existingEnrollment)
    throw new HttpError("You are already enrolled in this course", 400);

  const enrollment = await Enrollment.create({ userId, courseId });
  res.status(201).json({ message: "Enrolled successfully", enrollment });
});

export const getMyEnrollments = asyncHandler(async (req, res, next) => {
  const userId = req.user.userId;
  const enrollments = await Enrollment.find({ userId }).populate("courseId");
  res.status(200).json({ enrollments });
});

export const getCourseEnrollments = asyncHandler(async (req, res, next) => {
  const { courseId } = req.params;

  const course = await Course.findById(courseId);
  if (!course) throw new HttpError("Course not found", 404);

  if (
    course.createdBy.toString() !== req.user.userId &&
    req.user.role !== "admin"
  ) {
    throw new HttpError(
      "You are not authorized to view this course's enrollments",
      403,
    );
  }

  const enrollments = await Enrollment.find({ courseId }).populate(
    "userId",
    "userName email",
  );
  res.status(200).json({ enrollments });
});

export const unenrollFromCourse = asyncHandler(async (req, res, next) => {
  const { courseId } = req.params;
  const userId = req.user.userId;

  const enrollment = await Enrollment.findOneAndDelete({ userId, courseId });
  if (!enrollment) throw new HttpError("Enrollment not found", 404);

  res.status(200).json({ message: "Unenrolled successfully" });
});

export const getTeacherStats = asyncHandler(async (req, res, next) => {
  const userId = req.user.userId;

  const courses = await Course.find({ createdBy: userId });
  const courseIds = courses.map((c) => c._id);

  const totalStudents = await Enrollment.countDocuments({
    courseId: { $in: courseIds },
  });

  res.status(200).json({ totalStudents });
});

export const getAdminStats = asyncHandler(async (req, res, next) => {
  const totalEnrollments = await Enrollment.countDocuments();
  const totalCourses = await Course.countDocuments();
  const totalUsers = await mongoose.model("User").countDocuments();

  res.status(200).json({ totalEnrollments, totalCourses, totalUsers });
});
