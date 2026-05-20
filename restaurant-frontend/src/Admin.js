import React, { useState, useEffect } from 'react';

const BASE = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || res.statusText);
  return json;
}

const STATUSES = ["pending", "preparing", "ready", "delivered", "cancelled"];
const statusColor = {
  pending: "#ffbe33", preparing: "#ff9500", ready: "#34c759",
  delivered: "#30d158", cancelled: "#ff4444",
};

export default function Admin() {
  const [authed, setAuthed]   = useState(false);
  const [pw, setPw]           = useState('');
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  const loadOrders = () => {
    setLoading(true);
    request("/orders")
      .then(({ data }) => setOrders(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { if (authed) loadOrders(); }, [authed]);

  const updateStatus = async (id, status) => {
    try {
      await request(`/orders/${id}`, { method: "PUT", body: JSON.stringify({ status }) });
      loadOrders();
    } catch (err) { alert("Failed to update: " + err.message); }
  };

  const deleteOrder = async (id) => {
    if (!window.confirm("Delete this order?")) return;
    try {
      await request(`/orders/${id}`, { method: "DELETE" });
      loadOrders();
    } catch (err) { alert("Failed to delete: " + err.message); }
  };

  const checkPassword = () => {
    if (pw === 'bfc2026') setAuthed(true);
    else alert('Wrong password');
  };

  if (!authed) return (
    <div style={{ minHeight: '100vh', background: '#0e0b08', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: '#13100c', border: '1.5px solid rgba(255,190,51,0.2)', borderRadius: '16px', padding: '2.5rem', width: '320px' }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#ffbe33', margin: '0 0 1.5rem', textAlign: 'center' }}>Admin Access</h2>
        <input
          type="password" placeholder="Enter password" value={pw}
          onChange={e => setPw(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && checkPassword()}
          style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1.5px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1rem', outline: 'none', boxSizing: 'border-box', marginBottom: '1rem', fontFamily: 'inherit' }}
        />
        <button onClick={checkPassword} style={{ width: '100%', padding: '0.8rem', background: '#ffbe33', border: 'none', borderRadius: '8px', color: '#1a1409', fontWeight: 800, fontSize: '1rem', cursor: 'pointer' }}>Enter</button>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: '#0e0b08', padding: '2rem', fontFamily: 'Segoe UI, system-ui, sans-serif' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", color: '#ffbe33', fontSize: '2.5rem', margin: 0 }}>BFC Admin</h1>
            <p style={{ color: 'rgba(255,255,255,0.4)', margin: '0.25rem 0 0' }}>Manage orders in real time</p>
          </div>
          <button onClick={loadOrders} style={{ background: 'rgba(255,190,51,0.1)', border: '1.5px solid rgba(255,190,51,0.4)', color: '#ffbe33', padding: '0.6rem 1.25rem', borderRadius: '999px', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem' }}>↻ Refresh</button>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          {STATUSES.map(s => (
            <div key={s} style={{ background: '#13100c', border: '1.5px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '0.75rem 1.25rem', flex: 1, minWidth: '100px' }}>
              <p style={{ color: statusColor[s], fontSize: '1.5rem', fontWeight: 800, margin: 0 }}>{orders.filter(o => o.status === s).length}</p>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0.25rem 0 0' }}>{s}</p>
            </div>
          ))}
        </div>

        {loading && <p style={{ color: 'rgba(255,255,255,0.4)', textAlign: 'center' }}>Loading orders…</p>}
        {error   && <p style={{ color: '#ff4444', textAlign: 'center' }}>⚠ {error}</p>}
        {!loading && orders.length === 0 && <p style={{ color: 'rgba(255,255,255,0.3)', textAlign: 'center', padding: '4rem' }}>No orders yet.</p>}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {orders.map(order => (
            <div key={order._id} style={{ background: '#13100c', border: '1.5px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <h3 style={{ color: '#fff', margin: '0 0 0.25rem', fontSize: '1.1rem' }}>{order.customerName}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem', margin: 0 }}>{new Date(order.createdAt).toLocaleString()} · ID: {order._id.slice(-6)}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ color: '#ffbe33', fontWeight: 800, fontSize: '1.1rem' }}>${order.total.toFixed(2)}</span>
                  <span style={{ background: statusColor[order.status] + '22', color: statusColor[order.status], border: `1.5px solid ${statusColor[order.status]}44`, padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>{order.status}</span>
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                {order.items.map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.35rem 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>{item.name} × {item.quantity}</span>
                    <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {order.notes && <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.85rem', fontStyle: 'italic', margin: '0 0 1rem' }}>📝 {order.notes}</p>}

              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {STATUSES.filter(s => s !== order.status).map(s => (
                  <button key={s} onClick={() => updateStatus(order._id, s)} style={{ background: 'rgba(255,255,255,0.04)', border: '1.5px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.6)', padding: '0.4rem 0.9rem', borderRadius: '999px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}>→ {s}</button>
                ))}
                <button onClick={() => deleteOrder(order._id)} style={{ background: 'rgba(255,68,68,0.08)', border: '1.5px solid rgba(255,68,68,0.3)', color: '#ff4444', padding: '0.4rem 0.9rem', borderRadius: '999px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600, marginLeft: 'auto' }}>🗑 Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}