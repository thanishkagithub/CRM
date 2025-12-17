import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Users, DollarSign, Target, MessageSquare, CheckSquare, Home, UserPlus, Calendar, BarChart3, Download, Plus, Search, Edit, Trash2, Eye, X, AlertCircle, Menu, LogOut, Settings, Bell, ClipboardCheck, BellRing, FileText, CalendarDays, Briefcase } from 'lucide-react';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

const generateMockData = () => ({
  customers: [
    { id: '1', firstName: 'John', lastName: 'Smith', email: 'john.smith@example.com', phone: '+1-555-0101', company: 'Tech Corp', status: 'ACTIVE', source: 'Website', assignedTo: 'Sarah Johnson', createdAt: '2024-11-15' },
    { id: '2', firstName: 'Emma', lastName: 'Davis', email: 'emma.davis@example.com', phone: '+1-555-0102', company: 'Digital Solutions', status: 'VIP', source: 'Referral', assignedTo: 'Mike Brown', createdAt: '2024-10-20' },
    { id: '3', firstName: 'Michael', lastName: 'Johnson', email: 'michael.j@example.com', phone: '+1-555-0103', company: 'Startup Inc', status: 'ACTIVE', source: 'Cold Call', assignedTo: 'Sarah Johnson', createdAt: '2024-12-01' },
    { id: '4', firstName: 'Sarah', lastName: 'Williams', email: 'sarah.w@example.com', phone: '+1-555-0104', company: 'Enterprise Co', status: 'PROSPECT', source: 'Social Media', assignedTo: 'Mike Brown', createdAt: '2024-11-28' }
  ],
  leads: [
    { id: '1', firstName: 'Alice', lastName: 'Cooper', email: 'alice.c@example.com', phone: '+1-555-0201', company: 'NewTech', jobTitle: 'CEO', source: 'LinkedIn', status: 'QUALIFIED', score: 85, assignedTo: 'Sarah Johnson' },
    { id: '2', firstName: 'Bob', lastName: 'Taylor', email: 'bob.t@example.com', phone: '+1-555-0202', company: 'FastGrow', jobTitle: 'CTO', source: 'Website', status: 'CONTACTED', score: 65, assignedTo: 'Mike Brown' },
    { id: '3', firstName: 'Carol', lastName: 'Martinez', email: 'carol.m@example.com', phone: '+1-555-0203', company: 'CloudFirst', jobTitle: 'VP Sales', source: 'Event', status: 'NEW', score: 45, assignedTo: 'Sarah Johnson' }
  ],
  deals: [
    { id: '1', title: 'Enterprise Software License', description: 'Annual subscription for 100 users', value: 125000, stage: 'NEGOTIATION', probability: 75, expectedClose: '2024-12-20', customerName: 'John Smith' },
    { id: '2', title: 'Cloud Migration Project', description: 'Full infrastructure migration', value: 250000, stage: 'PROPOSAL', probability: 60, expectedClose: '2024-12-25', customerName: 'Emma Davis' },
    { id: '3', title: 'Consulting Services', description: 'Digital transformation consulting', value: 75000, stage: 'QUALIFICATION', probability: 40, expectedClose: '2025-01-10', customerName: 'Michael Johnson' }
  ],
  tickets: [
    { id: '1', subject: 'Login Issues', description: 'Unable to access account after password reset', priority: 'HIGH', status: 'IN_PROGRESS', category: 'Technical', customerName: 'John Smith' },
    { id: '2', subject: 'Billing Question', description: 'Invoice discrepancy for November', priority: 'MEDIUM', status: 'OPEN', category: 'Billing', customerName: 'Emma Davis' },
    { id: '3', subject: 'Feature Request', description: 'Request for custom reporting module', priority: 'LOW', status: 'PENDING', category: 'Feature', customerName: 'Michael Johnson' }
  ],
  tasks: [
    { id: '1', title: 'Follow up with John Smith', description: 'Discuss renewal terms', dueDate: '2024-12-11', priority: 'HIGH', status: 'TODO', assignedTo: 'Sarah Johnson' },
    { id: '2', title: 'Prepare proposal for Emma Davis', description: 'Cloud migration proposal document', dueDate: '2024-12-12', priority: 'URGENT', status: 'IN_PROGRESS', assignedTo: 'Mike Brown' },
    { id: '3', title: 'Demo scheduling', description: 'Schedule product demo with new leads', dueDate: '2024-12-13', priority: 'MEDIUM', status: 'TODO', assignedTo: 'Sarah Johnson' }
  ],
  attendance: [
    { id: '1', employeeName: 'Sarah Johnson', employeeId: 'EMP001', date: '2024-12-12', checkIn: '09:00 AM', checkOut: '05:30 PM', status: 'PRESENT', department: 'Sales' },
    { id: '2', employeeName: 'Mike Brown', employeeId: 'EMP002', date: '2024-12-12', checkIn: '09:15 AM', checkOut: '05:45 PM', status: 'PRESENT', department: 'Marketing' },
    { id: '3', employeeName: 'John Doe', employeeId: 'EMP003', date: '2024-12-12', checkIn: '-', checkOut: '-', status: 'ABSENT', department: 'IT' },
    { id: '4', employeeName: 'Jane Smith', employeeId: 'EMP004', date: '2024-12-12', checkIn: '10:00 AM', checkOut: '02:00 PM', status: 'HALF_DAY', department: 'HR' }
  ],
  reminders: [
    { id: '1', title: 'Team Meeting', description: 'Weekly sales team sync-up', date: '2024-12-13', time: '10:00 AM', type: 'MEETING', priority: 'HIGH', assignedTo: 'Sarah Johnson' },
    { id: '2', title: 'Contract Renewal', description: 'Tech Corp contract renewal due', date: '2024-12-15', time: '09:00 AM', type: 'DEADLINE', priority: 'URGENT', assignedTo: 'Mike Brown' },
    { id: '3', title: 'Follow-up Call', description: 'Call Emma Davis regarding proposal', date: '2024-12-14', time: '02:00 PM', type: 'CALL', priority: 'MEDIUM', assignedTo: 'Sarah Johnson' }
  ],
  letterFormats: [
    { id: '1', name: 'Offer Letter', category: 'HR', description: 'Standard job offer letter template', createdDate: '2024-11-01', lastModified: '2024-11-15' },
    { id: '2', name: 'Proposal Letter', category: 'Sales', description: 'Business proposal template', createdDate: '2024-10-20', lastModified: '2024-12-01' },
    { id: '3', name: 'Warning Letter', category: 'HR', description: 'Employee warning letter template', createdDate: '2024-09-15', lastModified: '2024-10-10' },
    { id: '4', name: 'Client Welcome', category: 'Customer Service', description: 'New client welcome letter', createdDate: '2024-11-10', lastModified: '2024-11-20' }
  ],
  schedules: [
    { id: '1', title: 'Product Demo', description: 'Demo for NewTech prospects', date: '2024-12-15', startTime: '10:00 AM', endTime: '11:00 AM', location: 'Conference Room A', attendees: 'Alice Cooper, Sarah Johnson', type: 'MEETING' },
    { id: '2', title: 'Training Session', description: 'CRM software training for new hires', date: '2024-12-16', startTime: '02:00 PM', endTime: '04:00 PM', location: 'Training Room', attendees: 'All new employees', type: 'TRAINING' },
    { id: '3', title: 'Client Call', description: 'Quarterly review with Enterprise Co', date: '2024-12-14', startTime: '03:00 PM', endTime: '04:00 PM', location: 'Virtual - Zoom', attendees: 'Sarah Williams, Mike Brown', type: 'CALL' }
  ],
  departments: [
    { id: '1', name: 'Sales', head: 'Sarah Johnson', employees: 15, budget: 500000, status: 'ACTIVE', location: 'Floor 2' },
    { id: '2', name: 'Marketing', head: 'Mike Brown', employees: 12, budget: 350000, status: 'ACTIVE', location: 'Floor 3' },
    { id: '3', name: 'IT', head: 'John Doe', employees: 20, budget: 800000, status: 'ACTIVE', location: 'Floor 1' },
    { id: '4', name: 'HR', head: 'Jane Smith', employees: 8, budget: 250000, status: 'ACTIVE', location: 'Floor 2' }
  ]
});

const CRMSystem = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [data, setData] = useState(generateMockData());
  const [selectedItem, setSelectedItem] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('view');
  const [searchTerm, setSearchTerm] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [formData, setFormData] = useState({});
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [showSettings, setShowSettings] = useState(false);

  const stats = {
    totalCustomers: data.customers.length,
    totalLeads: data.leads.length,
    totalDeals: data.deals.length,
    openTickets: data.tickets.filter(t => t.status === 'OPEN' || t.status === 'IN_PROGRESS').length,
    pendingTasks: data.tasks.filter(t => t.status === 'TODO' || t.status === 'IN_PROGRESS').length,
    totalRevenue: 495000
  };

  const revenueData = [
    { month: 'Jul', revenue: 145000 },
    { month: 'Aug', revenue: 189000 },
    { month: 'Sep', revenue: 234000 },
    { month: 'Oct', revenue: 198000 },
    { month: 'Nov', revenue: 267000 },
    { month: 'Dec', revenue: 312000 }
  ];

  const dealStageData = [
    { stage: 'Prospecting', count: 5 },
    { stage: 'Qualification', count: 8 },
    { stage: 'Proposal', count: 6 },
    { stage: 'Negotiation', count: 4 },
    { stage: 'Closed Won', count: 3 }
  ];

  const customerStatusData = [
    { name: 'Active', value: data.customers.filter(c => c.status === 'ACTIVE').length },
    { name: 'VIP', value: data.customers.filter(c => c.status === 'VIP').length },
    { name: 'Prospect', value: data.customers.filter(c => c.status === 'PROSPECT').length }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCreate = (type) => {
    const newId = String(Math.max(...data[type].map(item => parseInt(item.id || 0))) + 1);
    const newItem = { ...formData, id: newId };
    setData(prev => ({ ...prev, [type]: [...prev[type], newItem] }));
    setShowModal(false);
    setFormData({});
    alert('Record created successfully!');
  };

  const handleEdit = (item) => {
    setSelectedItem(item);
    setFormData(item);
    setModalMode('edit');
    setShowModal(true);
  };

  const handleUpdate = (type) => {
    setData(prev => ({
      ...prev,
      [type]: prev[type].map(item => item.id === selectedItem.id ? { ...item, ...formData } : item)
    }));
    setShowModal(false);
    setFormData({});
    setSelectedItem(null);
    alert('Record updated successfully!');
  };

  const handleDelete = (item, type) => {
    setItemToDelete({ item, type });
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    const { item, type } = itemToDelete;
    setData(prev => ({ ...prev, [type]: prev[type].filter(i => i.id !== item.id) }));
    setShowDeleteConfirm(false);
    setItemToDelete(null);
    alert('Record deleted successfully!');
  };

  const StatCard = ({ icon: Icon, title, value, color, trend }) => (
    <div className="bg-white rounded-lg shadow-md p-6 border-l-4 hover:shadow-lg transition-shadow" style={{ borderColor: color }}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-gray-500 text-sm font-medium uppercase tracking-wide">{title}</p>
          <p className="text-3xl font-bold mt-2 text-gray-800">{value}</p>
          {trend && (
            <p className={`text-sm mt-2 font-medium ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% vs last month
            </p>
          )}
        </div>
        <div className="p-4 rounded-full" style={{ backgroundColor: `${color}15` }}>
          <Icon size={32} style={{ color }} />
        </div>
      </div>
    </div>
  );

  const Sidebar = () => (
    <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-blue-900 to-blue-800 text-white min-h-screen transition-all duration-300 flex flex-col`}>
      <div className="p-4 border-b border-blue-700">
        <div className="flex items-center justify-between">
          {sidebarOpen && <h1 className="text-2xl font-bold">CRM Pro</h1>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-blue-700 rounded">
            <Menu size={20} />
          </button>
        </div>
      </div>
      
      <nav className="flex-1 p-4 overflow-y-auto">
        {[
          { id: 'dashboard', icon: Home, label: 'Dashboard' },
          { id: 'customers', icon: Users, label: 'Customers' },
          { id: 'leads', icon: UserPlus, label: 'Leads' },
          { id: 'deals', icon: Target, label: 'Deals' },
          { id: 'tickets', icon: MessageSquare, label: 'Tickets' },
          { id: 'tasks', icon: Calendar, label: 'Tasks' },
          { id: 'attendance', icon: ClipboardCheck, label: 'Attendance' },
          { id: 'reminders', icon: BellRing, label: 'Reminders' },
          { id: 'letterFormats', icon: FileText, label: 'Letter Formats' },
          { id: 'schedules', icon: CalendarDays, label: 'Schedules' },
          { id: 'departments', icon: Briefcase, label: 'Departments' },
          { id: 'reports', icon: BarChart3, label: 'Reports' }
        ].map(item => (
          <button
            key={item.id}
            onClick={() => { setCurrentView(item.id); setSearchTerm(''); }}
            className={`w-full flex items-center space-x-3 p-3 rounded-lg mb-2 transition-colors ${
              currentView === item.id ? 'bg-blue-700 shadow-lg' : 'hover:bg-blue-700/50'
            }`}
          >
            <item.icon size={20} />
            {sidebarOpen && <span className="font-medium">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-blue-700">
        <button 
          onClick={() => alert('Logout functionality')}
          className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <LogOut size={20} />
          {sidebarOpen && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  const Header = () => (
    <div className="bg-white shadow-md p-4 flex items-center justify-between mb-6">
      <h2 className="text-2xl font-bold text-gray-800 capitalize">{currentView.replace(/([A-Z])/g, ' $1').trim()}</h2>
      <div className="flex items-center space-x-4">
        <button onClick={() => setShowNotifications(!showNotifications)} className="p-2 hover:bg-gray-100 rounded-full relative">
          <Bell size={20} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button onClick={() => setShowSettings(!showSettings)} className="p-2 hover:bg-gray-100 rounded-full">
          <Settings size={20} />
        </button>
      </div>
      
      {showNotifications && (
        <div className="absolute right-4 top-20 bg-white shadow-xl rounded-lg p-4 w-80 z-50 border">
          <h3 className="font-bold text-lg mb-3">Notifications</h3>
          <div className="space-y-2">
            <div className="p-3 bg-blue-50 rounded">New lead assigned</div>
            <div className="p-3 bg-yellow-50 rounded">Deal closing tomorrow</div>
            <div className="p-3 bg-green-50 rounded">Task completed</div>
          </div>
        </div>
      )}
      
      {showSettings && (
        <div className="absolute right-4 top-20 bg-white shadow-xl rounded-lg p-4 w-80 z-50 border">
          <h3 className="font-bold text-lg mb-3">Settings</h3>
          <div className="space-y-2">
            <button className="w-full text-left p-3 hover:bg-gray-100 rounded">Profile</button>
            <button className="w-full text-left p-3 hover:bg-gray-100 rounded">Notifications</button>
            <button className="w-full text-left p-3 hover:bg-gray-100 rounded">Theme</button>
          </div>
        </div>
      )}
    </div>
  );

  const DashboardView = () => (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <StatCard icon={Users} title="Total Customers" value={stats.totalCustomers} color="#3b82f6" trend={12} />
        <StatCard icon={UserPlus} title="Active Leads" value={stats.totalLeads} color="#10b981" trend={8} />
        <StatCard icon={DollarSign} title="Total Revenue" value={`$${(stats.totalRevenue / 1000).toFixed(0)}K`} color="#f59e0b" trend={15} />
        <StatCard icon={Target} title="Active Deals" value={stats.totalDeals} color="#8b5cf6" trend={-3} />
        <StatCard icon={MessageSquare} title="Open Tickets" value={stats.openTickets} color="#ef4444" trend={-5} />
        <StatCard icon={CheckSquare} title="Pending Tasks" value={stats.pendingTasks} color="#ec4899" trend={7} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Deals by Stage</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dealStageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="stage" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Customer Status</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={customerStatusData} cx="50%" cy="50%" labelLine={false} label={e => `${e.name}: ${e.value}`} outerRadius={100} dataKey="value">
              {customerStatusData.map((entry, i) => <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  const getStatusColor = (status) => {
    const colors = {
      ACTIVE: 'bg-green-100 text-green-800', VIP: 'bg-purple-100 text-purple-800', PROSPECT: 'bg-blue-100 text-blue-800',
      NEW: 'bg-blue-100 text-blue-800', CONTACTED: 'bg-yellow-100 text-yellow-800', QUALIFIED: 'bg-green-100 text-green-800',
      OPEN: 'bg-red-100 text-red-800', IN_PROGRESS: 'bg-yellow-100 text-yellow-800', PENDING: 'bg-orange-100 text-orange-800',
      TODO: 'bg-blue-100 text-blue-800', NEGOTIATION: 'bg-purple-100 text-purple-800', PROPOSAL: 'bg-orange-100 text-orange-800',
      QUALIFICATION: 'bg-yellow-100 text-yellow-800', PRESENT: 'bg-green-100 text-green-800', ABSENT: 'bg-red-100 text-red-800',
      HALF_DAY: 'bg-yellow-100 text-yellow-800', MEETING: 'bg-blue-100 text-blue-800', DEADLINE: 'bg-red-100 text-red-800',
      CALL: 'bg-purple-100 text-purple-800', TRAINING: 'bg-green-100 text-green-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPriorityColor = (priority) => {
    const colors = { URGENT: 'text-red-600', HIGH: 'text-orange-600', MEDIUM: 'text-yellow-600', LOW: 'text-green-600' };
    return colors[priority] || 'text-gray-600';
  };

  const renderTableRow = (item, type) => {
    const ActionButtons = () => (
      <td className="px-6 py-4 whitespace-nowrap flex space-x-2">
        <button onClick={() => { setSelectedItem(item); setModalMode('view'); setShowModal(true); }} className="text-blue-600 hover:text-blue-900"><Eye size={18} /></button>
        <button onClick={() => handleEdit(item)} className="text-green-600 hover:text-green-900"><Edit size={18} /></button>
        <button onClick={() => handleDelete(item, type)} className="text-red-600 hover:text-red-900"><Trash2 size={18} /></button>
      </td>
    );

    if (type === 'customers') return (
      <tr key={item.id} className="hover:bg-gray-50">
        <td className="px-6 py-4"><div className="text-sm font-medium text-gray-900">{item.firstName} {item.lastName}</div><div className="text-sm text-gray-500">{item.phone}</div></td>
        <td className="px-6 py-4 text-sm">{item.company}</td>
        <td className="px-6 py-4 text-sm">{item.email}</td>
        <td className="px-6 py-4"><span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.status)}`}>{item.status}</span></td>
        <ActionButtons />
      </tr>
    );

    if (type === 'leads') return (
      <tr key={item.id} className="hover:bg-gray-50">
        <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.firstName} {item.lastName}</td>
        <td className="px-6 py-4 text-sm">{item.company}</td>
        <td className="px-6 py-4"><span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.status)}`}>{item.status}</span></td>
        <td className="px-6 py-4"><div className="flex items-center"><div className="w-16 bg-gray-200 rounded-full h-2 mr-2"><div className="bg-blue-600 h-2 rounded-full" style={{width: `${item.score}%`}}></div></div><span className="text-sm">{item.score}</span></div></td>
        <ActionButtons />
      </tr>
    );

    if (type === 'deals') return (
      <tr key={item.id} className="hover:bg-gray-50">
        <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.title}</td>
        <td className="px-6 py-4 text-sm">{item.customerName}</td>
        <td className="px-6 py-4 text-sm font-bold text-green-600">${item.value.toLocaleString()}</td>
        <td className="px-6 py-4"><span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.stage)}`}>{item.stage}</span></td>
        <ActionButtons />
      </tr>
    );

    if (type === 'tickets') return (
      <tr key={item.id} className="hover:bg-gray-50">
        <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.subject}</td>
        <td className="px-6 py-4 text-sm">{item.customerName}</td>
        <td className="px-6 py-4"><span className={`text-xs font-semibold ${getPriorityColor(item.priority)}`}>{item.priority}</span></td>
        <td className="px-6 py-4"><span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.status)}`}>{item.status}</span></td>
        <ActionButtons />
      </tr>
    );

    if (type === 'tasks') return (
      <tr key={item.id} className="hover:bg-gray-50">
        <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.title}</td>
        <td className="px-6 py-4 text-sm">{item.dueDate}</td>
        <td className="px-6 py-4"><span className={`text-xs font-semibold ${getPriorityColor(item.priority)}`}>{item.priority}</span></td>
        <td className="px-6 py-4"><span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.status)}`}>{item.status}</span></td>
        <ActionButtons />
      </tr>
    );

    if (type === 'attendance') return (
      <tr key={item.id} className="hover:bg-gray-50">
        <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.employeeName}</td>
        <td className="px-6 py-4 text-sm">{item.employeeId}</td>
        <td className="px-6 py-4 text-sm">{item.department}</td>
        <td className="px-6 py-4 text-sm">{item.date}</td>
        <td className="px-6 py-4 text-sm">{item.checkIn}</td>
        <td className="px-6 py-4 text-sm">{item.checkOut}</td>
        <td className="px-6 py-4"><span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.status)}`}>{item.status}</span></td>
        <ActionButtons />
      </tr>
    );

    if (type === 'reminders') return (
      <tr key={item.id} className="hover:bg-gray-50">
        <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.title}</td>
        <td className="px-6 py-4 text-sm">{item.date}</td>
        <td className="px-6 py-4 text-sm">{item.time}</td>
        <td className="px-6 py-4"><span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.type)}`}>{item.type}</span></td>
        <td className="px-6 py-4"><span className={`text-xs font-semibold ${getPriorityColor(item.priority)}`}>{item.priority}</span></td>
        <ActionButtons />
      </tr>
    );

    if (type === 'letterFormats') return (
      <tr key={item.id} className="hover:bg-gray-50">
        <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.name}</td>
        <td className="px-6 py-4 text-sm">{item.category}</td>
        <td className="px-6 py-4 text-sm">{item.description}</td>
        <td className="px-6 py-4 text-sm">{item.lastModified}</td>
        <ActionButtons />
      </tr>
    );

    if (type === 'schedules') return (
      <tr key={item.id} className="hover:bg-gray-50">
        <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.title}</td>
        <td className="px-6 py-4 text-sm">{item.date}</td>
        <td className="px-6 py-4 text-sm">{item.startTime} - {item.endTime}</td>
        <td className="px-6 py-4 text-sm">{item.location}</td>
        <td className="px-6 py-4"><span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.type)}`}>{item.type}</span></td>
        <ActionButtons />
      </tr>
    );

    if (type === 'departments') return (
      <tr key={item.id} className="hover:bg-gray-50">
        <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.name}</td>
        <td className="px-6 py-4 text-sm">{item.head}</td>
        <td className="px-6 py-4 text-sm">{item.employees}</td>
        <td className="px-6 py-4 text-sm font-bold text-green-600">${item.budget.toLocaleString()}</td>
        <td className="px-6 py-4 text-sm">{item.location}</td>
        <td className="px-6 py-4"><span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.status)}`}>{item.status}</span></td>
        <ActionButtons />
      </tr>
    );
  };

  const GenericListView = ({ type, columns, headerColor }) => {
    const filteredData = data[type].filter(item =>
      Object.values(item).some(val => String(val).toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
      <div>
        <div className="bg-white rounded-lg shadow-md p-4 mb-6 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
              <input
                type="text"
                placeholder={`Search ${type}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <button
            onClick={() => { setModalMode('create'); setFormData({}); setShowModal(true); }}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={20} />
            <span>Add New</span>
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className={headerColor}>
                <tr>
                  {columns.map(col => (
                    <th key={col} className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                      {col}
                    </th>
                  ))}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredData.map(item => renderTableRow(item, type))}
              </tbody>
            </table>
          </div>
          {filteredData.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <AlertCircle className="mx-auto mb-2" size={48} />
              <p>No records found</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  const Modal = () => {
    if (!showModal) return null;

    const getCurrentType = () => {
      if (currentView === 'customers') return 'customers';
      if (currentView === 'leads') return 'leads';
      if (currentView === 'deals') return 'deals';
      if (currentView === 'tickets') return 'tickets';
      if (currentView === 'tasks') return 'tasks';
      if (currentView === 'attendance') return 'attendance';
      if (currentView === 'reminders') return 'reminders';
      if (currentView === 'letterFormats') return 'letterFormats';
      if (currentView === 'schedules') return 'schedules';
      if (currentView === 'departments') return 'departments';
      return 'customers';
    };

    const renderFormFields = () => {
      const type = getCurrentType();
      
      if (type === 'attendance') return (
        <>
          <input name="employeeName" placeholder="Employee Name" value={formData.employeeName || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <input name="employeeId" placeholder="Employee ID" value={formData.employeeId || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <input name="department" placeholder="Department" value={formData.department || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <input name="date" type="date" placeholder="Date" value={formData.date || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <input name="checkIn" placeholder="Check In Time" value={formData.checkIn || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <input name="checkOut" placeholder="Check Out Time" value={formData.checkOut || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <select name="status" value={formData.status || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'}>
            <option value="">Select Status</option>
            <option value="PRESENT">Present</option>
            <option value="ABSENT">Absent</option>
            <option value="HALF_DAY">Half Day</option>
          </select>
        </>
      );

      if (type === 'reminders') return (
        <>
          <input name="title" placeholder="Title" value={formData.title || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <textarea name="description" placeholder="Description" value={formData.description || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <input name="date" type="date" value={formData.date || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <input name="time" placeholder="Time" value={formData.time || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <select name="type" value={formData.type || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'}>
            <option value="">Select Type</option>
            <option value="MEETING">Meeting</option>
            <option value="DEADLINE">Deadline</option>
            <option value="CALL">Call</option>
          </select>
          <select name="priority" value={formData.priority || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'}>
            <option value="">Select Priority</option>
            <option value="URGENT">Urgent</option>
            <option value="HIGH">High</option>
            <option value="MEDIUM">Medium</option>
            <option value="LOW">Low</option>
          </select>
          <input name="assignedTo" placeholder="Assigned To" value={formData.assignedTo || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
        </>
      );

      if (type === 'letterFormats') return (
        <>
          <input name="name" placeholder="Letter Name" value={formData.name || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <input name="category" placeholder="Category" value={formData.category || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <textarea name="description" placeholder="Description" value={formData.description || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <input name="createdDate" type="date" value={formData.createdDate || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <input name="lastModified" type="date" value={formData.lastModified || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
        </>
      );

      if (type === 'schedules') return (
        <>
          <input name="title" placeholder="Title" value={formData.title || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <textarea name="description" placeholder="Description" value={formData.description || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <input name="date" type="date" value={formData.date || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <input name="startTime" placeholder="Start Time" value={formData.startTime || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <input name="endTime" placeholder="End Time" value={formData.endTime || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <input name="location" placeholder="Location" value={formData.location || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <input name="attendees" placeholder="Attendees" value={formData.attendees || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <select name="type" value={formData.type || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'}>
            <option value="">Select Type</option>
            <option value="MEETING">Meeting</option>
            <option value="TRAINING">Training</option>
            <option value="CALL">Call</option>
          </select>
        </>
      );

      if (type === 'departments') return (
        <>
          <input name="name" placeholder="Department Name" value={formData.name || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <input name="head" placeholder="Department Head" value={formData.head || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <input name="employees" type="number" placeholder="Number of Employees" value={formData.employees || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <input name="budget" type="number" placeholder="Budget" value={formData.budget || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <input name="location" placeholder="Location" value={formData.location || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'} />
          <select name="status" value={formData.status || ''} onChange={handleInputChange} className="w-full p-2 border rounded" disabled={modalMode === 'view'}>
            <option value="">Select Status</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        </>
      );

      return <p className="text-gray-600">Form fields for {type}</p>;
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">
              {modalMode === 'view' ? 'View' : modalMode === 'edit' ? 'Edit' : 'Create'} {getCurrentType()}
            </h3>
            <button onClick={() => { setShowModal(false); setFormData({}); setSelectedItem(null); }} className="text-gray-500 hover:text-gray-700">
              <X size={24} />
            </button>
          </div>
          <div className="space-y-4">
            {renderFormFields()}
          </div>
          {modalMode !== 'view' && (
            <div className="mt-6 flex justify-end space-x-2">
              <button onClick={() => { setShowModal(false); setFormData({}); setSelectedItem(null); }} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                Cancel
              </button>
              <button
                onClick={() => modalMode === 'create' ? handleCreate(getCurrentType()) : handleUpdate(getCurrentType())}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                {modalMode === 'create' ? 'Create' : 'Update'}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const DeleteConfirmModal = () => {
    if (!showDeleteConfirm) return null;
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-md">
          <div className="flex items-center space-x-3 mb-4">
            <AlertCircle className="text-red-600" size={24} />
            <h3 className="text-xl font-bold">Confirm Delete</h3>
          </div>
          <p className="text-gray-600 mb-6">Are you sure you want to delete this record? This action cannot be undone.</p>
          <div className="flex justify-end space-x-2">
            <button onClick={() => { setShowDeleteConfirm(false); setItemToDelete(null); }} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              Cancel
            </button>
            <button onClick={confirmDelete} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
              Delete
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <Header />
        <div className="p-6">
          {currentView === 'dashboard' && <DashboardView />}
          {currentView === 'customers' && <GenericListView type="customers" columns={['Name', 'Company', 'Email', 'Status']} headerColor="bg-blue-50" />}
          {currentView === 'leads' && <GenericListView type="leads" columns={['Name', 'Company', 'Status', 'Score']} headerColor="bg-green-50" />}
          {currentView === 'deals' && <GenericListView type="deals" columns={['Title', 'Customer', 'Value', 'Stage']} headerColor="bg-purple-50" />}
          {currentView === 'tickets' && <GenericListView type="tickets" columns={['Subject', 'Customer', 'Priority', 'Status']} headerColor="bg-red-50" />}
          {currentView === 'tasks' && <GenericListView type="tasks" columns={['Title', 'Due Date', 'Priority', 'Status']} headerColor="bg-yellow-50" />}
          {currentView === 'attendance' && <GenericListView type="attendance" columns={['Employee', 'ID', 'Department', 'Date', 'Check In', 'Check Out', 'Status']} headerColor="bg-teal-50" />}
          {currentView === 'reminders' && <GenericListView type="reminders" columns={['Title', 'Date', 'Time', 'Type', 'Priority']} headerColor="bg-orange-50" />}
          {currentView === 'letterFormats' && <GenericListView type="letterFormats" columns={['Name', 'Category', 'Description', 'Last Modified']} headerColor="bg-indigo-50" />}
          {currentView === 'schedules' && <GenericListView type="schedules" columns={['Title', 'Date', 'Time', 'Location', 'Type']} headerColor="bg-pink-50" />}
          {currentView === 'departments' && <GenericListView type="departments" columns={['Name', 'Head', 'Employees', 'Budget', 'Location', 'Status']} headerColor="bg-cyan-50" />}
          {currentView === 'reports' && (
            <div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Monthly Revenue</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="revenue" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Deal Pipeline</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={dealStageData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="stage" type="category" width={100} />
                      <Tooltip />
                      <Bar dataKey="count" fill="#10b981" radius={[0, 8, 8, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Customer Distribution</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie 
                        data={customerStatusData} 
                        cx="50%" 
                        cy="50%" 
                        labelLine={false} 
                        label={e => `${e.name}: ${e.value}`} 
                        outerRadius={100} 
                        dataKey="value"
                      >
                        {customerStatusData.map((entry, i) => <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Lead Sources</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie 
                        data={[
                          { name: 'Website', value: 8 },
                          { name: 'Referral', value: 6 },
                          { name: 'Social Media', value: 5 },
                          { name: 'Cold Call', value: 4 },
                          { name: 'LinkedIn', value: 7 }
                        ]} 
                        cx="50%" 
                        cy="50%" 
                        outerRadius={100} 
                        dataKey="value"
                        label
                      >
                        {COLORS.map((color, i) => <Cell key={`cell-${i}`} fill={color} />)}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Ticket Status Overview</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={[
                      { status: 'Open', count: data.tickets.filter(t => t.status === 'OPEN').length },
                      { status: 'In Progress', count: data.tickets.filter(t => t.status === 'IN_PROGRESS').length },
                      { status: 'Pending', count: data.tickets.filter(t => t.status === 'PENDING').length }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="status" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#ef4444" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Task Priority Distribution</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie 
                        data={[
                          { name: 'Urgent', value: data.tasks.filter(t => t.priority === 'URGENT').length },
                          { name: 'High', value: data.tasks.filter(t => t.priority === 'HIGH').length },
                          { name: 'Medium', value: data.tasks.filter(t => t.priority === 'MEDIUM').length },
                          { name: 'Low', value: data.tasks.filter(t => t.priority === 'LOW').length }
                        ]} 
                        cx="50%" 
                        cy="50%" 
                        labelLine={false}
                        label={e => e.value > 0 ? `${e.name}: ${e.value}` : ''}
                        outerRadius={100} 
                        dataKey="value"
                      >
                        {[COLORS[3], COLORS[2], COLORS[1], COLORS[4]].map((color, i) => <Cell key={`cell-${i}`} fill={color} />)}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Department Headcount</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={data.departments.map(d => ({ name: d.name, employees: d.employees }))}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="employees" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Department Budget Allocation</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie 
                        data={data.departments.map(d => ({ name: d.name, value: d.budget }))} 
                        cx="50%" 
                        cy="50%" 
                        labelLine={false}
                        label={e => `${e.name}: ${(e.value/1000).toFixed(0)}K`}
                        outerRadius={100} 
                        dataKey="value"
                      >
                        {data.departments.map((entry, i) => <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip formatter={(value) => `${value.toLocaleString()}`} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Attendance Overview</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={[
                      { status: 'Present', count: data.attendance.filter(a => a.status === 'PRESENT').length },
                      { status: 'Absent', count: data.attendance.filter(a => a.status === 'ABSENT').length },
                      { status: 'Half Day', count: data.attendance.filter(a => a.status === 'HALF_DAY').length }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="status" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#10b981" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Lead Score Distribution</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={data.leads.map((l, i) => ({ name: `Lead ${i+1}`, score: l.score }))}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="score" stroke="#f59e0b" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Revenue Growth Trend</h3>
                <ResponsiveContainer width="100%" height={350}>
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRevenue2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="revenue" stroke="#10b981" fillOpacity={1} fill="url(#colorRevenue2)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
      </div>
      <Modal />
      <DeleteConfirmModal />
    </div>
  );
};

export default CRMSystem;