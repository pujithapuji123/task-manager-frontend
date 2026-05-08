import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const API_URL = 'https://task-manager-backend-production-ebbc.up.railway.app';

function App() {
  const [user, setUser] = useState(null);
  const [isSignup, setIsSignup] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [memberList, setMemberList] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Member' });
  const [newTask, setNewTask] = useState({ title: '', dueDate: '', assignedTo: '' });

  const fetchTasks = useCallback(async () => {
    try {
      const res = await axios.get(`${API_URL}/tasks`);
      // PRIVACY FILTER: Members only see tasks assigned to THEM
      const myTasks = user.role === 'Admin' ? res.data : res.data.filter(t => t.assignedTo === user.name);
      setTasks(myTasks);
    } catch (e) { console.error(e); }
  }, [user]);

  const fetchMembers = useCallback(async () => {
    try {
      const res = await axios.get(`${API_URL}/members`);
      setMemberList(res.data);
    } catch (e) { console.error(e); }
  }, []);

  useEffect(() => {
    if (user) {
      fetchTasks();
      if (user.role === 'Admin') fetchMembers();
    }
  }, [user, fetchTasks, fetchMembers]);

  const handleAuth = async (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!emailRegex.test(formData.email)) return alert("Invalid Email Format");
    if (isSignup && !passwordRegex.test(formData.password)) {
      return alert("Password must be 8+ chars, 1 Cap, 1 Number, 1 Special Char (@$!%*?&)");
    }

    try {
      const res = await axios.post(`${API_URL}/${isSignup ? 'register' : 'login'}`, formData);
      if (isSignup) { alert("Registration Success!"); setIsSignup(false); }
      else { setUser(res.data); }
    } catch (e) { alert("Auth Failed"); }
  };

  const assignTask = async () => {
    if (!newTask.title || !newTask.dueDate || !newTask.assignedTo) return alert("Fill all fields");
    await axios.post(`${API_URL}/tasks`, newTask);
    setNewTask({ title: '', dueDate: '', assignedTo: '' });
    fetchTasks();
    alert("Task Assigned!");
  };

  if (!user) return (
    <div style={styles.authPage}>
      <div style={styles.authCard}>
        <h1 style={styles.brand}>EduTask <span style={{color:'#818cf8'}}>Dark</span></h1>
        <form onSubmit={handleAuth} style={styles.formCol}>
          {isSignup && <input style={styles.darkInput} placeholder="Full Name" onChange={e=>setFormData({...formData, name:e.target.value})} required />}
          <input style={styles.darkInput} placeholder="Email" type="email" onChange={e=>setFormData({...formData, email:e.target.value})} required />
          <input style={styles.darkInput} placeholder="Password" type="password" onChange={e=>setFormData({...formData, password:e.target.value})} required />
          {isSignup && (
            <select style={styles.darkInput} onChange={e=>setFormData({...formData, role:e.target.value})}>
              <option value="Member">Member</option><option value="Admin">Admin</option>
            </select>
          )}
          <button style={styles.primeBtn} type="submit">{isSignup ? "Create Account" : "Login"}</button>
        </form>
        <p onClick={()=>setIsSignup(!isSignup)} style={styles.link}>{isSignup ? "Back to Login" : "New Member? Sign Up"}</p>
      </div>
    </div>
  );

  return (
    <div style={styles.dashboard}>
      <nav style={styles.navbar}>
        <h2 style={styles.navBrand}>EduTask <span style={{color:'#818cf8'}}>Dashboard</span></h2>
        <div style={styles.navRight}>
          <span style={styles.badge}>{user.role}</span>
          <span style={{color:'#fff'}}>{user.name}</span>
          <button style={styles.logout} onClick={()=>setUser(null)}>Logout</button>
        </div>
      </nav>

      <div style={styles.container}>
        <div style={styles.stats}>
          <div style={styles.statBox}><h3>{tasks.length}</h3><p>Total Tasks</p></div>
          <div style={{...styles.statBox, color:'#4ade80'}}><h3>{tasks.filter(t=>t.status==='Completed').length}</h3><p>Done</p></div>
        </div>

        {user.role === 'Admin' && (
          <div style={styles.adminBox}>
            <h4 style={{marginBottom:'15px'}}>Assign to Member</h4>
            <div style={styles.adminGrid}>
              <input style={styles.darkInput} placeholder="Task" value={newTask.title} onChange={e=>setNewTask({...newTask, title:e.target.value})} />
              <input style={styles.darkInput} type="date" value={newTask.dueDate} onChange={e=>setNewTask({...newTask, dueDate:e.target.value})} />
              <select style={styles.darkInput} value={newTask.assignedTo} onChange={e=>setNewTask({...newTask, assignedTo:e.target.value})}>
                <option value="">Select Member</option>
                {memberList.map(m => <option key={m._id} value={m.name}>{m.name}</option>)}
              </select>
              <button style={styles.primeBtn} onClick={assignTask}>Assign</button>
            </div>
          </div>
        )}

        <h3 style={{color:'#fff', marginBottom:'20px'}}>Task Board</h3>
        <div style={styles.taskGrid}>
          {tasks.map(t => (
            <div key={t._id} style={styles.taskCard}>
              <div style={styles.cardHeader}>
                <span style={{...styles.tag, background: t.status==='Completed' ? '#065f46' : '#92400e'}}>{t.status}</span>
                <span style={{fontSize:'12px', color:'#94a3b8'}}>{new Date(t.dueDate).toLocaleDateString()}</span>
              </div>
              <h4 style={{color:'#f1f5f9', margin:'10px 0'}}>{t.title}</h4>
              <p style={{fontSize:'13px', color:'#94a3b8'}}>👤 {t.assignedTo}</p>
              {t.status === 'Pending' && t.assignedTo === user.name && (
                <button style={styles.doneBtn} onClick={async ()=>{
                  await axios.patch(`${API_URL}/tasks/${t._id}`);
                  fetchTasks();
                }}>Mark Finished</button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  authPage: { height: '100vh', background: '#020617', display: 'flex', justifyContent: 'center', alignItems: 'center' },
  authCard: { background: '#0f172a', padding: '40px', borderRadius: '24px', width: '380px', textAlign: 'center', border: '1px solid #1e293b' },
  brand: { fontSize: '28px', color: '#fff', marginBottom: '30px' },
  formCol: { display: 'flex', flexDirection: 'column', gap: '15px' },
  darkInput: { padding: '12px', borderRadius: '12px', background: '#1e293b', border: '1px solid #334155', color: '#fff', outline: 'none' },
  primeBtn: { padding: '12px', background: '#4f46e5', color: '#fff', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' },
  link: { color: '#818cf8', cursor: 'pointer', marginTop: '20px', fontSize: '14px' },
  dashboard: { minHeight: '100vh', background: '#020617' },
  navbar: { display: 'flex', justifyContent: 'space-between', padding: '15px 40px', background: '#0f172a', borderBottom: '1px solid #1e293b' },
  navBrand: { color: '#fff', margin: 0 },
  navRight: { display: 'flex', alignItems: 'center', gap: '20px' },
  badge: { background: '#4f46e5', color: '#fff', padding: '3px 12px', borderRadius: '20px', fontSize: '11px' },
  logout: { background: '#ef4444', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer' },
  container: { padding: '40px' },
  stats: { display: 'flex', gap: '25px', marginBottom: '30px' },
  statBox: { flex: 1, background: '#0f172a', padding: '25px', borderRadius: '20px', textAlign: 'center', color: '#fff', border: '1px solid #1e293b' },
  adminBox: { background: '#0f172a', padding: '25px', borderRadius: '24px', marginBottom: '40px', border: '1px solid #1e293b', color: '#fff' },
  adminGrid: { display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '15px' },
  taskGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px' },
  taskCard: { background: '#0f172a', padding: '25px', borderRadius: '20px', border: '1px solid #1e293b' },
  cardHeader: { display: 'flex', justifyContent: 'space-between' },
  tag: { padding: '3px 10px', borderRadius: '15px', color: '#fff', fontSize: '10px', fontWeight: 'bold' },
  doneBtn: { width: '100%', marginTop: '20px', padding: '10px', background: '#10b981', color: '#fff', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }
};

export default App;