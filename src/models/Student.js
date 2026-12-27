import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  fullName: { type: String, required: [true, 'Full name is required'], trim: true, minlength: 2, maxlength: 80 },
  rollNumber: { type: String, required: [true, 'Roll number is required'], trim: true, uppercase: true, unique: true },
  email: { type: String, required: [true, 'Email is required'], trim: true, lowercase: true, unique: true,
      },
  phone: { type: String, required: [true, 'Phone number is required'], trim: true, match: [/^[0-9+ -]{8,15}$/, 'Enter a valid phone number'] },
  course: { type: String, required: [true, 'Course is required'], trim: true },
  semester: { type: Number, required: true, min: 1, max: 12 },
  admissionYear: { type: Number, required: true, min: 2000, max: 2100 }
}, { timestamps: true });

export default mongoose.model('Student', studentSchema);
