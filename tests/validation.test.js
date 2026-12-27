import test from 'node:test';
import assert from 'node:assert/strict';

function validStudent(input) {
  const errors = [];
  if (!input.fullName || input.fullName.trim().length < 2) errors.push('Full name is required (at least 2 characters)');
  if (!input.rollNumber?.trim()) errors.push('Roll number is required');
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(input.email || '')) errors.push('Enter a valid email');
  if (!/^[0-9+ -]{8,15}$/.test(input.phone || '')) errors.push('Enter a valid phone number');
  if (!input.course?.trim()) errors.push('Course is required');
  if (!Number.isInteger(Number(input.semester)) || Number(input.semester) < 1 || Number(input.semester) > 12) errors.push('Semester must be between 1 and 12');
  if (!Number.isInteger(Number(input.admissionYear)) || Number(input.admissionYear) < 2000 || Number(input.admissionYear) > 2100) errors.push('Enter a valid admission year');
  return errors;
}

test('accepts a valid student record', () => {
  assert.deepEqual(validStudent({ fullName:'Asha Sharma', rollNumber:'CSE-01', email:'asha@example.com', phone:'9876543210', course:'B.Tech CSE', semester:2, admissionYear:2026 }), []);
});
test('rejects invalid student details', () => {
  assert.ok(validStudent({ fullName:'A', rollNumber:'', email:'wrong', phone:'abc', course:'', semester:15, admissionYear:1800 }).length >= 5);
});
