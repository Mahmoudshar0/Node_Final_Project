import mongoose from "mongoose";
import Rate from "../../DB/models/rate.model.js";
import Course from "../../DB/models/course.model.js";
import Enrollment from "../../DB/models/enrollment.model.js";
import asyncHandler from "../../error/asyncHandler.js";
import HttpError from "../../error/HTTPError.js";

// Add Rate
export const addRate = asyncHandler(async (req, res, next) => {
  const { courseId, rate } = req.body;
  const userId = req.user.userId;

  // Check if course exists
  const course = await Course.findById(courseId);
  if (!course) throw new HttpError("Course not found", 404);

  // Check if user is enrolled in the course
  const enrollment = await Enrollment.findOne({ userId, courseId });
  if (!enrollment)
    throw new HttpError("You must be enrolled in the course to rate it", 403);

  // Check if user already rated the course
  const existingRate = await Rate.findOne({ userId, courseId });
  if (existingRate)
    throw new HttpError("You have already rated this course", 400);

  const newRate = await Rate.create({ userId, courseId, rate });
  res.status(201).json({ message: "Rate added successfully", rate: newRate });
});

// Get All Rates for a Course
export const getCourseRates = asyncHandler(async (req, res, next) => {
  const { courseId } = req.params;
  const rates = await Rate.find({ courseId }).populate(
    "userId",
    "userName email",
  );

  // Calculate average rate
  const stats = await Rate.aggregate([
    { $match: { courseId: new mongoose.Types.ObjectId(courseId) } },
    {
      $group: {
        _id: "$courseId",
        avgRate: { $avg: "$rate" },
        count: { $sum: 1 },
      },
    },
  ]);

  res.status(200).json({ rates, stats: stats[0] || { avgRate: 0, count: 0 } });
});

// Update Rate
export const updateRate = asyncHandler(async (req, res, next) => {
  const { rate } = req.body;
  const rateId = req.params.id;
  const userId = req.user.userId;

  const existingRate = await Rate.findById(rateId);
  if (!existingRate) throw new HttpError("Rate not found", 404);

  if (existingRate.userId.toString() !== userId) {
    throw new HttpError("You are not authorized to update this rate", 403);
  }

  existingRate.rate = rate;
  await existingRate.save();

  res
    .status(200)
    .json({ message: "Rate updated successfully", rate: existingRate });
});

// Delete Rate
export const deleteRate = asyncHandler(async (req, res, next) => {
  const rateId = req.params.id;
  const userId = req.user.userId;
  const userRole = req.user.role;

  const existingRate = await Rate.findById(rateId);
  if (!existingRate) throw new HttpError("Rate not found", 404);

  if (existingRate.userId.toString() !== userId && userRole !== "admin") {
    throw new HttpError("You are not authorized to delete this rate", 403);
  }

  await Rate.findByIdAndDelete(rateId);
  res.status(200).json({ message: "Rate deleted successfully" });
});

// Get Admin Stats
export const getAdminStats = asyncHandler(async (req, res, next) => {
  const stats = await Rate.aggregate([
    {
      $group: {
        _id: null,
        avgRate: { $avg: "$rate" },
        count: { $sum: 1 },
      },
    },
  ]);

  res.status(200).json({
    avgRate: stats[0]?.avgRate ? parseFloat(stats[0].avgRate.toFixed(1)) : 0,
    totalRatings: stats[0]?.count || 0,
  });
});
