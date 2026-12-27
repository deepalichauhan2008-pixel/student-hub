import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const empty = {
  fullName: '',
  rollNumber: '',
  email: '',
  phone: '',
  course: '',
  semester: '1',
  admissionYear: String(new Date().getFullYear())
};

export default function StudentForm({ initial, onClose, onSave, busy }) {
  const [form, setForm] = useState(empty);

  useEffect(() => setForm(
    initial
      ? {
          ...initial,
          semester: String(initial.semester),
          admissionYear: String(initial.admissionYear)
        }
      : empty
  ), [initial]);

  const change = e => setForm(prev => ({
    ...prev,
    [e.target.name]: e.target.value
  }));

  const submit = e => {
    e.preventDefault();
    onSave({
      ...form,
      semester: Number(form.semester),
      admissionYear: Number(form.admissionYear)
    });
  };

  return (
    <div
      className="modal-backdrop"
      onMouseDown={e => e.target === e.currentTarget && onClose()}
    >
      <form className="modal" onSubmit={submit}>
        <div className="modal-head">
          <div>
            <span className="eyebrow">
              {initial ? 'UPDATE RECORD' : 'NEW RECORD'}
            </span>
            <h2>{initial ? 'Edit student' : 'Add student'}</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose}>
            <X size={19} />
          </button>
        </div>

        <div className="form-grid">
          <label>
            Full name
            <input name="fullName" value={form.fullName} onChange={change}
              placeholder="e.g. Asha Sharma" required minLength="2" maxLength="80" />
          </label>

          <label>
            Roll number
            <input name="rollNumber" value={form.rollNumber} onChange={change}
              placeholder="e.g. CSE-026" required />
          </label>

          <label>
            Email address
            <input name="email" type="email" value={form.email} onChange={change}
              placeholder="student@college.edu" required />
          </label>

          <label>
            Phone number
            <input name="phone" value={form.phone} onChange={change}
              placeholder="10-digit phone" required minLength="8" maxLength="15" />
          </label>

          <label>
            Course / branch
            <select name="course" value={form.course} onChange={change} required>
              <option value="">Select course</option>
              {['B.Tech CSE', 'B.Tech AIML', 'BCA', 'BBA', 'B.Com', 'BA', 'B.Sc'].map(x =>
                <option key={x}>{x}</option>
              )}
            </select>
          </label>

          <label>
            Semester
            <select name="semester" value={form.semester} onChange={change}>
              {Array.from({ length: 12 }, (_, i) =>
                <option key={i + 1} value={i + 1}>{i + 1}</option>
              )}
            </select>
          </label>

          <label>
            Admission year
            <input name="admissionYear" type="number" min="2000" max="2100"
              value={form.admissionYear} onChange={change} required />
          </label>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn primary" disabled={busy}>
            {busy ? 'Saving...' : initial ? 'Save changes' : 'Add student'}
          </button>
        </div>
      </form>
    </div>
  );
}