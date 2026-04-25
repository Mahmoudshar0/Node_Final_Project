import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../DB/models/user.model.js";
import Course from "../DB/models/course.model.js";
import Lesson from "../DB/models/lesson.model.js";
import Enrollment from "../DB/models/enrollment.model.js";
import Comment from "../DB/models/comment.model.js";
import Rate from "../DB/models/rate.model.js";

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to MongoDB for seeding...");

    // Clear existing data
    await User.deleteMany({});
    await Course.deleteMany({});
    await Lesson.deleteMany({});
    await Enrollment.deleteMany({});
    await Comment.deleteMany({});
    await Rate.deleteMany({});
    console.log("Cleared existing data.");

    // Create Admin
    const admin = await User.create({
      userName: "Admin User",
      email: "admin@edu.com",
      password: "password123",
      role: "admin"
    });

    // Create Teachers
    const teacher1 = await User.create({
      userName: "Dr. Sarah Johnson",
      email: "sarah@edu.com",
      password: "password123",
      role: "teacher"
    });

    const teacher2 = await User.create({
      userName: "Prof. Michael Chen",
      email: "michael@edu.com",
      password: "password123",
      role: "teacher"
    });

    // Create Students
    const student1 = await User.create({
      userName: "Alice Smith",
      email: "alice@student.com",
      password: "password123",
      role: "student"
    });

    const student2 = await User.create({
      userName: "Bob Wilson",
      email: "bob@student.com",
      password: "password123",
      role: "student"
    });

    const student3 = await User.create({
      userName: "Charlie Brown",
      email: "charlie@student.com",
      password: "password123",
      role: "student"
    });

    console.log("Users created.");

    // Create Courses for Teacher 1
    const courses = [];
    courses.push(await Course.create({
      courseName: "Introduction to React.js",
      courseDescription: "Learn the fundamentals of React including components, hooks, and state management.",
      createdBy: teacher1._id
    }));

    courses.push(await Course.create({
      courseName: "Advanced Node.js Patterns",
      courseDescription: "Master asynchronous programming, streams, and microservices with Node.js.",
      createdBy: teacher1._id
    }));

    // Create Courses for Teacher 2
    courses.push(await Course.create({
      courseName: "UI/UX Design Essentials",
      courseDescription: "Design beautiful and intuitive user interfaces using modern design principles.",
      createdBy: teacher2._id
    }));

    courses.push(await Course.create({
      courseName: "Fullstack Web Development",
      courseDescription: "Go from zero to hero by building real-world applications with the MERN stack.",
      createdBy: teacher2._id
    }));

    console.log("Courses created.");

    // Create Lessons for each course
    for (const course of courses) {
      await Lesson.create({
        lessonName: `Getting Started with ${course.courseName}`,
        lessonContent: `In this first lesson, we will cover the basic environment setup and high-level overview of ${course.courseName}. We will look at the tools required and the roadmap for this course.`,
        order: 1,
        courseId: course._id
      });

      await Lesson.create({
        lessonName: "Core Concepts and Fundamentals",
        lessonContent: "This lesson dives deep into the primary building blocks. We will explore the architecture and key features that make this technology so powerful in modern development workflows.",
        order: 2,
        courseId: course._id
      });

      await Lesson.create({
        lessonName: "Building Your First Project",
        lessonContent: "Now it's time to put everything we've learned into practice. We will build a small but functional application that demonstrates all the concepts covered so far.",
        order: 3,
        courseId: course._id
      });
    }

    console.log("Lessons created.");

    // Enroll students in courses
    await Enrollment.create({ userId: student1._id, courseId: courses[0]._id });
    await Enrollment.create({ userId: student1._id, courseId: courses[2]._id });
    
    await Enrollment.create({ userId: student2._id, courseId: courses[1]._id });
    await Enrollment.create({ userId: student2._id, courseId: courses[3]._id });

    await Enrollment.create({ userId: student3._id, courseId: courses[0]._id });
    await Enrollment.create({ userId: student3._id, courseId: courses[3]._id });

    console.log("Enrollments created.");

    // Add some Rates and Comments
    for (const course of courses) {
      // Rates are per course
      await Rate.create({
        userId: student1._id,
        courseId: course._id,
        rate: 5
      });

      // Get lessons for this course to add comments
      const lessons = await Lesson.find({ courseId: course._id });
      for (const lesson of lessons) {
        await Comment.create({
          lessonId: lesson._id,
          createdBy: student1._id,
          commentContent: `Insightful lesson on ${lesson.lessonName}! Looking forward to more.`
        });
      }
    }

    console.log("Rates and Comments created.");
    console.log("Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedData();
