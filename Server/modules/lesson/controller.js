import Lesson from "../../DB/models/lesson.model.js";
import Course from "../../DB/models/course.model.js";
import asyncHandler from "../../error/asyncHandler.js";
import HttpError from "../../error/HTTPError.js";

export const addLesson = asyncHandler(async (req, res, next) => {
  const { lessonName, lessonContent, order, courseId } = req.body;

  const course = await Course.findById(courseId);
  if (!course) throw new HttpError("Course not found", 404);

  if (course.createdBy.toString() !== req.user.userId && req.user.role !== "admin") {
    throw new HttpError("You are not authorized to add lessons to this course", 403);
  }

  const lesson = await Lesson.create({
    lessonName,
    lessonContent,
    order,
    courseId,
  });

  res.status(201).json({ message: "Lesson added successfully", lesson });
});

export const getCourseLessons = asyncHandler(async (req, res, next) => {
  const { courseId } = req.params;
  const course = await Course.findById(courseId);
  if (!course) throw new HttpError("Course not found", 404);

  const lessons = await Lesson.find({ courseId }).sort({ order: 1 });
  res.status(200).json({ lessons });
});

export const getLessonById = asyncHandler(async (req, res, next) => {
  const lesson = await Lesson.findById(req.params.id).populate("courseId", "courseName");
  if (!lesson) throw new HttpError("Lesson not found", 404);
  res.status(200).json({ lesson });
});

export const updateLesson = asyncHandler(async (req, res, next) => {
  const lesson = await Lesson.findById(req.params.id).populate("courseId");
  if (!lesson) throw new HttpError("Lesson not found", 404);

  if (!lesson.courseId) throw new HttpError("Course not found", 404);

  if (lesson.courseId.createdBy.toString() !== req.user.userId && req.user.role !== "admin") {
    throw new HttpError("You are not authorized to update this lesson", 403);
  }

  const updatedLesson = await Lesson.findByIdAndUpdate(req.params.id, req.body, { returnDocument: "after" });
  res.status(200).json({ message: "Lesson updated successfully", updatedLesson });
});

export const deleteLesson = asyncHandler(async (req, res, next) => {
  const lesson = await Lesson.findById(req.params.id).populate("courseId");
  if (!lesson) throw new HttpError("Lesson not found", 404);

  if (!lesson.courseId) throw new HttpError("Course not found", 404);

  if (lesson.courseId.createdBy.toString() !== req.user.userId && req.user.role !== "admin") {
    throw new HttpError("You are not authorized to delete this lesson", 403);
  }

  await Lesson.findByIdAndDelete(req.params.id);
  res.status(200).json({ message: "Lesson deleted successfully" });
});
