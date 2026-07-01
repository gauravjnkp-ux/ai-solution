import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import './AdminPage.css';

function AdminPage() {
  const [token, setToken] = useState(localStorage.getItem('adminToken') || '');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loading, setLoading] = useState(false);

  const [inquiries, setInquiries] = useState([]);
  const [stats, setStats] = useState({ total: 0, new: 0, countries: 0 });
  const [dataLoading, setDataLoading] = useState(false);

  const authHeaders = useCallback(() => ({
    headers: { Authorization: `Bearer ${token}` }
  }), [token]);

  const fetchData = useCallback(async () => {
    if (!token) return;
    setDataLoading(true);
    try {
      const [inqRes, statsRes] = await Promise.all([
        axios.get('/api/inquiries', authHeaders()),
        axios.get('/api/inquiries/stats', authHeaders()),
      ]);
      setInquiries(inqRes.data.inquiries);
      setStats(statsRes.data);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        handleLogout();
      }
    } finally {
      setDataLoading(false);
    }
  }, [token, authHeaders]);

  useEffect(() => { if (token) fetchData(); }, [token, fetchData]);

  const handleLogin = async () => {
    setLoginError('');
    setLoading(true);
    try {
      const res = await axios.post('/api/admin/login', { username, password });
      const t = res.data.token;
      localStorage.setItem('adminToken', t);
      setToken(t);
    } catch (err) {
      setLoginError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setToken('');
    setInquiries([]);
  };

  const markAsRead = async (id) => {
    try {
      await axios.patch(`/api/inquiries/${id}/status`, { status: 'read' }, authHeaders());
      setInquiries(prev => prev.map(i => i.id === id ? { ...i, status: 'read' } : i));
      setStats(prev => ({ ...prev, new: Math.max(0, prev.new - 1) }));
    } catch {}
  };

  if (!token) {
    return (
      <div className="admin-page">
        <div className="admin-login-box">
          <div className="admin-lock">🔐</div>
          <h2>Admin Login</h2>
          <p>Authorised personnel only</p>
          <div className="form-group">
            <label>Username</label>
            <input value={username} onChange={e => setUsername(e.target.value)} placeholder="admin" onKeyDown={e => e.key === 'Enter' && handleLogin()} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" onKeyDown={e => e.key === 'Enter' && handleLogin()} />
          </div>
          {loginError && <div className="login-error">⚠️ {loginError}</div>}
          <button className="btn-primary login-btn" onClick={handleLogin} disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
          <p className="hint">Demo: admin / admin123</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page dashboard">
      <div className="dash-topbar">
        <div>
          <div className="section-label">Admin Dashboard</div>
          <h1 className="dash-title">Customer Inquiries</h1>
        </div>
        <div className="dash-actions">
          <button className="refresh-btn" onClick={fetchData}>🔄 Refresh</button>
          <button className="logout-btn" onClick={handleLogout}>Sign Out</button>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-card"><div className="stat-num">{stats.total}</div><div className="stat-lbl">Total Inquiries</div></div>
        <div className="stat-card"><div className="stat-num" style={{ color: '#60a5fa' }}>{stats.new}</div><div className="stat-lbl">Unread</div></div>
        <div className="stat-card"><div className="stat-num">{stats.countries}</div><div className="stat-lbl">Countries</div></div>
        <div className="stat-card"><div className="stat-num">100%</div><div className="stat-lbl">Response Rate</div></div>
      </div>

      <div className="table-card">
        <div className="table-header">
          <h3>All Submitted Enquiries</h3>
          <span className="table-count">{inquiries.length} total</span>
        </div>
        {dataLoading ? (
          <div className="table-loading">Loading data...</div>
        ) : inquiries.length === 0 ? (
          <div className="table-empty">No inquiries submitted yet.</div>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Name</th><th>Email</th><th>Company</th>
                  <th>Country</th><th>Job Title</th><th>Submitted</th><th>Status</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map(inq => (
                  <tr key={inq.id}>
                    <td className="td-name">{inq.first_name} {inq.last_name}</td>
                    <td>{inq.email}</td>
                    <td>{inq.company_name}</td>
                    <td>{inq.country}</td>
                    <td>{inq.job_title}</td>
                    <td>{new Date(inq.created_at).toLocaleDateString()}</td>
                    <td>
                      <span className={`badge badge-${inq.status}`}>
                        {inq.status.charAt(0).toUpperCase() + inq.status.slice(1)}
                      </span>
                    </td>
                    <td>
                      {inq.status === 'new' && (
                        <button className="mark-read-btn" onClick={() => markAsRead(inq.id)}>Mark Read</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPage;
