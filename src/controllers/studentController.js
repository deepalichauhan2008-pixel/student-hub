import mongoose from 'mongoose';
import Student from '../models/Student.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listStudents = asyncHandler(async (req, res) => {
  const { search = '', course = '', semester = '' } = req.query;
  const filter = {};
  if (course) filter.course = course;
  if (semester) filter.semester = Number(semester);
  if (search.trim()) {
    const safe = search.trim().replace(/[.*+?^${}()|[\\]\\\\]/g, '\\$&');
    filter.$or = [
      { fullName: { $regex: safe, $options: 'i' } },
      { rollNumber: { $regex: safe, $options: 'i' } },
      { email: { $regex: safe, $options: 'i' } }
    ];
  }
  const students = await Student.find(filter).sort({ createdAt: -1 });
  res.json({ success: true, count: students.length, data: students });
});

export const getStudent = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid student ID' });
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ success: false, message: 'Student not found' });
  res.json({ success: true, data: student });
});

export const createStudent = asyncHandler(async (req, res) => {
  const student = await Student.create(req.body);
  res.status(201).json({ success: true, message: 'Student added successfully', data: student });
});

export const updateStudent = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid student ID' });
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!student) return res.status(404).json({ success: false, message: 'Student not found' });
  res.json({ success: true, message: 'Student updated successfully', data: student });
});

export const deleteStudent = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid student ID' });
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ success: false, message: 'Student not found' });
  res.json({ success: true, message: 'Student deleted successfully' });
});

export const dashboardSummary = asyncHandler(async (_req, res) => {
  const [totalStudents, courses] = await Promise.all([
    Student.countDocuments(),
    Student.distinct('course')
  ]);
  const semesterCounts = await Student.aggregate([
    { $group: { _id: '$semester', count: { $sum: 1 } } },
    { $sort: { _id: 1 } }
  ]);
  res.json({ success: true, data: { totalStudents, totalCourses: courses.length, semesterCounts } });
});
