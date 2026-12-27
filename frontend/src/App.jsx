import { useCallback, useEffect, useMemo, useState } from 'react';
import { Users, GraduationCap, BookOpen, Search, Plus, LayoutDashboard, Pencil, Trash2, X, Menu, ChevronDown, RefreshCw, ArrowUpRight } from 'lucide-react';
import StudentForm from './components/StudentForm.jsx';
import { createStudent, deleteStudent, getDashboard, getStudents, updateStudent } from './services/api.js';

export default function App() {
  const [students,setStudents] = useState([]);
  const [summary,setSummary] = useState({ totalStudents:0,totalCourses:0,semesterCounts:[] });
  const [search,setSearch] = useState('');
  const [course,setCourse] = useState('');
  const [semester,setSemester] = useState('');
  const [modal,setModal] = useState(null);
  const [busy,setBusy] = useState(false);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState('');
  const [notice,setNotice] = useState('');
  const [mobileNav,setMobileNav] = useState(false);

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const [s,d] = await Promise.all([getStudents({search,course,semester}),getDashboard()]);
      setStudents(s.data); setSummary(d.data);
    } catch(e) { setError(e.message); }
    finally { setLoading(false); }
  },[search,course,semester]);
  useEffect(()=>{ const t=setTimeout(load,250); return ()=>clearTimeout(t); },[load]);

  const courses = useMemo(()=>[...new Set(students.map(s=>s.course))].sort(),[students]);
  const save = async data => {
    setBusy(true); setError('');
    try {
      if(modal?.student) await updateStudent(modal.student._id,data); else await createStudent(data);
      setModal(null); setNotice(modal?.student?'Student updated successfully':'Student added successfully'); await load();
    } catch(e) { setError(e.message); } finally { setBusy(false); }
  };
  const remove = async student => {
    if(!window.confirm(`Delete ${student.fullName}'s record?`)) return;
    try { await deleteStudent(student._id); setNotice('Student record deleted'); await load(); }
    catch(e) { setError(e.message); }
  };
  const clear = () => { setSearch(''); setCourse(''); setSemester(''); };

  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav?'show':''}`}>
      <div className="brand"><div className="brand-mark"><GraduationCap size={22}/></div><span>student<span className="brand-light">hub</span><small>COLLEGE PORTAL</small></span><button className="mobile-close" onClick={()=>setMobileNav(false)}><X/></button></div>
      <div className="nav-label">WORKSPACE</div><div className="nav-item active"><LayoutDashboard size={18}/> Dashboard</div>
      <div className="nav-label second">MANAGEMENT</div><div className="nav-item selected"><Users size={18}/> Student records <span className="nav-count">{summary.totalStudents}</span></div>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon">?</div><b>Need a hand?</b><p>Manage your college records with ease.</p></div><div className="profile"><div className="avatar">A</div><div><b>Admin User</b><small>College administrator</small></div><ChevronDown size={16}/></div></div>
    </aside>
    {mobileNav&&<div className="nav-overlay" onClick={()=>setMobileNav(false)}/>}
    <main className="main">
      <header className="topbar"><button className="mobile-menu" onClick={()=>setMobileNav(true)}><Menu/></button><div className="crumb">Workspace <span>/</span> <b>Student records</b></div><div className="top-right"><span className="live-dot"/> Academic records <div className="top-avatar">A</div></div></header>
      <section className="content">
        <div className="welcome-row"><div><div className="eyebrow">OVERVIEW</div><h1>Student records</h1><p className="subtitle">Manage and keep track of your college students.</p></div><button className="btn primary add-top" onClick={()=>setModal({})}><Plus size={17}/> Add student</button></div>
        {error&&<div className="alert error"><span>{error}</span><button onClick={()=>setError('')}><X size={16}/></button></div>}
        {notice&&<div className="alert success"><span>{notice}</span><button onClick={()=>setNotice('')}><X size={16}/></button></div>}
        <div className="stats">
          <div className="stat-card"><div className="stat-icon blue"><Users/></div><div className="stat-label">TOTAL STUDENTS</div><div className="stat-value">{summary.totalStudents}</div><div className="stat-foot">Registered student records</div></div>
          <div className="stat-card"><div className="stat-icon violet"><BookOpen/></div><div className="stat-label">ACTIVE COURSES</div><div className="stat-value">{summary.totalCourses}</div><div className="stat-foot">Courses represented in records</div></div>
          <div className="stat-card"><div className="stat-icon green"><GraduationCap/></div><div className="stat-label">SEMESTERS</div><div className="stat-value">{summary.semesterCounts.length}</div><div className="stat-foot">Semesters with student records</div></div>
        </div>
        <section className="panel">
          <div className="panel-heading"><div><h2>All students</h2><p>View, search and manage student information.</p></div><button className="btn primary compact" onClick={()=>setModal({})}><Plus size={16}/> Add student</button></div>
          <div className="toolbar"><div className="search-box"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name, roll number or email..."/>{search&&<button onClick={()=>setSearch('')}><X size={15}/></button>}</div><select value={course} onChange={e=>setCourse(e.target.value)}><option value="">All courses</option>{['B.Tech CSE','B.Tech AIML','BCA','BBA','B.Com','BA','B.Sc'].map(c=><option key={c}>{c}</option>)}</select><select value={semester} onChange={e=>setSemester(e.target.value)}><option value="">All semesters</option>{Array.from({length:12},(_,i)=><option key={i+1} value={i+1}>Semester {i+1}</option>)}</select><button className="btn secondary filter-clear" onClick={clear}>Clear</button><button className="icon-btn refresh" onClick={load} title="Refresh"><RefreshCw size={16}/></button></div>
          <div className="table-wrap"><table><thead><tr><th>STUDENT</th><th>ROLL NUMBER</th><th>COURSE</th><th>SEMESTER</th><th>ADMISSION</th><th className="actions-head">ACTIONS</th></tr></thead><tbody>
            {loading?<tr><td colSpan="6" className="empty">Loading student records...</td></tr>:students.length===0?<tr><td colSpan="6" className="empty"><div className="empty-icon"><Users/></div><b>No students found</b><span>Add a student or adjust your search filters.</span></td></tr>:students.map(s=><tr key={s._id}><td><div className="student-cell"><div className="student-avatar">{s.fullName.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase()}</div><div><b>{s.fullName}</b><small>{s.email}</small></div></div></td><td><span className="roll">{s.rollNumber}</span></td><td>{s.course}</td><td><span className="semester-pill">Sem {s.semester}</span></td><td>{s.admissionYear}</td><td><div className="row-actions"><button title="Edit" onClick={()=>setModal({student:s})}><Pencil size={16}/></button><button title="Delete" className="delete" onClick={()=>remove(s)}><Trash2 size={16}/></button></div></td></tr>)}
          </tbody></table></div>
          <div className="table-footer"><span>Showing <b>{students.length}</b> student record{students.length===1?'':'s'}</span><span>StudentHub <ArrowUpRight size={13}/></span></div>
        </section>
        <footer>© {new Date().getFullYear()} StudentHub · College Student Record Management</footer>
      </section>
    </main>
    {modal&&<StudentForm initial={modal.student} busy={busy} onClose={()=>setModal(null)} onSave={save}/>}
  </div>;
}
