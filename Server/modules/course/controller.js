import Course from "../../DB/models/course.model.js";
import asyncHandler from "../../error/asyncHandler.js";
import HttpError from "../../error/HTTPError.js";

// Add Course
export const addCourse = asyncHandler(async (req, res, next) => {
  const { courseName, courseDescription } = req.body;
  const course = await Course.create({
    courseName,
    courseDescription,
    createdBy: req.user.userId,
  });
  res.status(201).json({ message: "Course added successfully", course });
});

// Get All Courses
export const getAllCourses = asyncHandler(async (req, res, next) => {
  const courses = await Course.find().populate("createdBy", "userName email");
  res.status(200).json({ courses });
});

// Get Course By ID
export const getCourseById = asyncHandler(async (req, res, next) => {
  const course = await Course.findById(req.params.id).populate("createdBy", "userName email");
  if (!course) throw new HttpError("Course not found", 404);
  res.status(200).json({ course });
});

// Update Course
export const updateCourse = asyncHandler(async (req, res, next) => {
  const course = await Course.findById(req.params.id);
  if (!course) throw new HttpError("Course not found", 404);

  // Check if the user is the creator or an admin
  if (course.createdBy.toString() !== req.user.userId && req.user.role !== "admin") {
    throw new HttpError("You are not authorized to update this course", 403);
  }

  const updatedCourse = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.status(200).json({ message: "Course updated successfully", updatedCourse });
});

// Delete Course
export const deleteCourse = asyncHandler(async (req, res, next) => {
  const course = await Course.findById(req.params.id);
  if (!course) throw new HttpError("Course not found", 404);

  // Check if the user is the creator or an admin
  if (course.createdBy.toString() !== req.user.userId && req.user.role !== "admin") {
    throw new HttpError("You are not authorized to delete this course", 403);
  }

  await Course.findByIdAndDelete(req.params.id);
  res.status(200).json({ message: "Course deleted successfully" });
});
