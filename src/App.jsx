import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Users, 
  Package, 
  Settings, 
  LogOut, 
  Search, 
  Bell, 
  TrendingUp, 
  TrendingDown, 
  MoreVertical 
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import './index.css';

const data = [
  { name: 'Mon', revenue: 4000, orders: 240 },
  { name: 'Tue', revenue: 3000, orders: 139 },
  { name: 'Wed', revenue: 2000, orders: 980 },
  { name: 'Thu', revenue: 2780, orders: 390 },
  { name: 'Fri', revenue: 1890, orders: 480 },
  { name: 'Sat', revenue: 2390, orders: 380 },
  { name: 'Sun', revenue: 3490, orders: 430 },
];

const recentOrders = [
  { id: '#ORD-001', customer: 'John Doe', product: 'MacBook Pro M3', date: 'Oct 24, 2023', amount: '$1,999.00', status: 'Delivered' },
  { id: '#ORD-002', customer: 'Jane Smith', product: 'AirPods Max', date: 'Oct 23, 2023', amount: '$549.00', status: 'Processing' },
  { id: '#ORD-003', customer: 'Robert Johnson', product: 'iPhone 15 Pro', date: 'Oct 22, 2023', amount: '$1,099.00', status: 'Shipped' },
  { id: '#ORD-004', customer: 'Emily Davis', product: 'iPad Air', date: 'Oct 21, 2023', amount: '$599.00', status: 'Delivered' },
];

function SidebarItem({ icon: Icon, label, active }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      padding: '0.75rem 1.5rem',
      color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
      backgroundColor: active ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
      borderRight: active ? '3px solid var(--accent)' : '3px solid transparent',
      cursor: 'pointer',
      transition: 'all 0.2s'
    }}>
      <Icon size={20} style={{ color: active ? 'var(--accent)' : 'var(--text-secondary)' }} />
      <span style={{ fontWeight: 500 }}>{label}</span>
    </div>
  );
}

function StatCard({ title, value, change, isPositive }) {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 500 }}>{title}</span>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <h2 style={{ fontSize: '2rem', margin: 0 }}>{value}</h2>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.25rem',
          color: isPositive ? 'var(--success)' : 'var(--danger)',
          fontSize: '0.9rem',
          fontWeight: 600
        }}>
          {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          {change}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div style={{ padding: '2rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: '32px', height: '32px', backgroundColor: 'var(--accent)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Package size={20} color="white" />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em' }}>Nexus<span style={{ color: 'var(--accent)' }}>Cart</span></span>
        </div>
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
          <SidebarItem icon={LayoutDashboard} label="Dashboard" active />
          <SidebarItem icon={ShoppingCart} label="Orders" />
          <SidebarItem icon={Package} label="Products" />
          <SidebarItem icon={Users} label="Customers" />
          <SidebarItem icon={Settings} label="Settings" />
        </div>

        <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
            <LogOut size={20} />
            <span style={{ fontWeight: 500 }}>Logout</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Topbar */}
        <header className="topbar">
          <div style={{ position: 'relative', width: '300px' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input 
              type="text" 
              placeholder="Search anything..." 
              style={{
                width: '100%',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '0.6rem 1rem 0.6rem 2.5rem',
                color: 'var(--text-primary)',
                outline: 'none',
              }}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ position: 'relative', cursor: 'pointer' }}>
              <Bell size={20} color="var(--text-secondary)" />
              <div style={{ position: 'absolute', top: '-2px', right: '-2px', width: '8px', height: '8px', backgroundColor: 'var(--accent)', borderRadius: '50%' }}></div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Hardik Sangani</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Admin</span>
              </div>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                H
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Dashboard Area */}
        <div className="scroll-area">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h1 style={{ fontSize: '1.5rem' }}>Overview</h1>
            <button style={{ backgroundColor: 'var(--accent)', color: 'white', padding: '0.6rem 1.2rem', borderRadius: '6px', fontWeight: 500 }}>
              Download Report
            </button>
          </div>

          {/* Stat Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
            <StatCard title="Total Revenue" value="$45,231.89" change="+20.1%" isPositive={true} />
            <StatCard title="Active Orders" value="3,564" change="+12.5%" isPositive={true} />
            <StatCard title="Total Customers" value="89,432" change="-2.4%" isPositive={false} />
            <StatCard title="Conversion Rate" value="3.24%" change="+4.1%" isPositive={true} />
          </div>

          {/* Charts Row */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
            <div className="card">
              <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Revenue Overview</h3>
              <div style={{ height: '300px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" tickLine={false} axisLine={false} />
                    <YAxis stroke="#9CA3AF" tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                    <Tooltip contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#F9FAFB', borderRadius: '8px' }} />
                    <Area type="monotone" dataKey="revenue" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.1rem' }}>Recent Users</h3>
                <MoreVertical size={18} color="var(--text-secondary)" />
              </div>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ width: '120px', height: '120px', borderRadius: '50%', border: '4px solid var(--border-color)', borderTopColor: 'var(--accent)', transform: 'rotate(45deg)' }}></div>
                <div style={{ textAlign: 'center' }}>
                  <h4 style={{ fontSize: '1.5rem' }}>84%</h4>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>New registrations</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Orders Table */}
          <div className="card">
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Recent Orders</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                    <th style={{ padding: '1rem', fontWeight: 500 }}>Order ID</th>
                    <th style={{ padding: '1rem', fontWeight: 500 }}>Customer</th>
                    <th style={{ padding: '1rem', fontWeight: 500 }}>Product</th>
                    <th style={{ padding: '1rem', fontWeight: 500 }}>Date</th>
                    <th style={{ padding: '1rem', fontWeight: 500 }}>Amount</th>
                    <th style={{ padding: '1rem', fontWeight: 500 }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order, idx) => (
                    <tr key={idx} style={{ borderBottom: idx !== recentOrders.length - 1 ? '1px solid var(--border-color)' : 'none' }}>
                      <td style={{ padding: '1rem', fontWeight: 500 }}>{order.id}</td>
                      <td style={{ padding: '1rem' }}>{order.customer}</td>
                      <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{order.product}</td>
                      <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{order.date}</td>
                      <td style={{ padding: '1rem', fontWeight: 500 }}>{order.amount}</td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{
                          padding: '0.25rem 0.75rem',
                          borderRadius: '99px',
                          fontSize: '0.8rem',
                          fontWeight: 500,
                          backgroundColor: order.status === 'Delivered' ? 'rgba(16, 185, 129, 0.1)' : order.status === 'Processing' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                          color: order.status === 'Delivered' ? 'var(--success)' : order.status === 'Processing' ? '#F59E0B' : 'var(--accent)',
                        }}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
