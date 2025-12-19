import React, { useState } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Users, DollarSign, Target, MessageSquare, CheckSquare, Home, UserPlus, Calendar, BarChart3, Menu, LogOut, Settings, Bell, ClipboardCheck, BellRing, FileText, CalendarDays, Briefcase, TrendingUp, ShoppingCart, Cog, Megaphone, Package } from 'lucide-react';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export default function CRMDashboard() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedMenu, setExpandedMenu] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const stats = {
    totalCustomers: 4,
    totalLeads: 3,
    totalDeals: 3,
    openTickets: 2,
    pendingTasks: 2,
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
    { stage: 'Won', count: 3 }
  ];

  const customerStatusData = [
    { name: 'Active', value: 2 },
    { name: 'VIP', value: 1 },
    { name: 'Prospect', value: 1 }
  ];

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

  const Sidebar = () => {
    const menuItems = [
      { 
        id: 'dashboard', 
        icon: Home, 
        label: 'Dashboard',
        subItems: [
          { id: 'dashboard', label: 'Overview' },
          { id: 'analytics', label: 'Analytics' },
          { id: 'kpi-metrics', label: 'KPI Metrics' }
        ]
      },
      { 
        id: 'customers', 
        icon: Users, 
        label: 'Customers',
        subItems: [
          { id: 'all-customers', label: 'All Customers' },
          { id: 'customer-segments', label: 'Segments' },
          { id: 'customer-import', label: 'Import Customers' },
          { id: 'customer-export', label: 'Export Data' }
        ]
      },
      { 
        id: 'leads', 
        icon: UserPlus, 
        label: 'Leads',
        subItems: [
          { id: 'all-leads', label: 'All Leads' },
          { id: 'lead-capture', label: 'Lead Capture Forms' },
          { id: 'lead-scoring', label: 'Lead Scoring' },
          { id: 'lead-assignment', label: 'Assignment Rules' },
          { id: 'lead-nurturing', label: 'Lead Nurturing' }
        ]
      },
      { 
        id: 'sales', 
        icon: TrendingUp, 
        label: 'Sales',
        subItems: [
          { id: 'deals', label: 'All Deals' },
          { id: 'pipeline', label: 'Pipeline View' },
          { id: 'forecasting', label: 'Sales Forecasting' },
          { id: 'won-lost', label: 'Won/Lost Analysis' },
          { id: 'quotes', label: 'Quotes & Proposals' },
          { id: 'sales-targets', label: 'Sales Targets' }
        ]
      },
      { 
        id: 'accounts', 
        icon: Briefcase, 
        label: 'Accounts',
        subItems: [
          { id: 'all-accounts', label: 'All Accounts' },
          { id: 'account-hierarchy', label: 'Account Hierarchy' },
          { id: 'account-health', label: 'Account Health' },
          { id: 'key-accounts', label: 'Key Accounts' },
          { id: 'account-plans', label: 'Account Plans' }
        ]
      },
      { 
        id: 'tickets', 
        icon: MessageSquare, 
        label: 'Support',
        subItems: [
          { id: 'all-tickets', label: 'All Tickets' },
          { id: 'ticket-queue', label: 'Queue Management' },
          { id: 'sla-management', label: 'SLA Management' },
          { id: 'knowledge-base', label: 'Knowledge Base' },
          { id: 'escalations', label: 'Escalations' }
        ]
      },
      { 
        id: 'operations', 
        icon: Cog, 
        label: 'Operations',
        subItems: [
          { id: 'workflow-automation', label: 'Workflow Automation' },
          { id: 'process-management', label: 'Process Management' },
          { id: 'resource-planning', label: 'Resource Planning' },
          { id: 'inventory', label: 'Inventory Management' },
          { id: 'supply-chain', label: 'Supply Chain' }
        ]
      },
      { 
        id: 'marketing', 
        icon: Megaphone, 
        label: 'Marketing',
        subItems: [
          { id: 'campaigns', label: 'Campaigns' },
          { id: 'email-marketing', label: 'Email Marketing' },
          { id: 'social-media', label: 'Social Media' },
          { id: 'marketing-analytics', label: 'Marketing Analytics' },
          { id: 'content-library', label: 'Content Library' },
          { id: 'marketing-roi', label: 'ROI Tracking' }
        ]
      },
      { 
        id: 'departments', 
        icon: Package, 
        label: 'Departments',
        subItems: [
          { id: 'all-departments', label: 'All Departments' },
          { id: 'org-chart', label: 'Org Chart' },
          { id: 'department-budget', label: 'Budget Planning' },
          { id: 'department-performance', label: 'Performance' },
          { id: 'headcount', label: 'Headcount Planning' }
        ]
      },
      { 
        id: 'tasks', 
        icon: Calendar, 
        label: 'Tasks',
        subItems: [
          { id: 'all-tasks', label: 'All Tasks' },
          { id: 'my-tasks', label: 'My Tasks' },
          { id: 'team-tasks', label: 'Team Tasks' },
          { id: 'task-templates', label: 'Templates' }
        ]
      },
      { 
        id: 'attendance', 
        icon: ClipboardCheck, 
        label: 'Attendance',
        subItems: [
          { id: 'daily-attendance', label: 'Daily Attendance' },
          { id: 'attendance-reports', label: 'Reports' },
          { id: 'leave-management', label: 'Leave Management' },
          { id: 'timesheet', label: 'Timesheets' }
        ]
      },
      { 
        id: 'reminders', 
        icon: BellRing, 
        label: 'Reminders',
        subItems: [
          { id: 'all-reminders', label: 'All Reminders' },
          { id: 'recurring-reminders', label: 'Recurring' },
          { id: 'reminder-settings', label: 'Settings' }
        ]
      },
      { 
        id: 'documents', 
        icon: FileText, 
        label: 'Documents',
        subItems: [
          { id: 'letter-templates', label: 'Letter Templates' },
          { id: 'contracts', label: 'Contracts' },
          { id: 'proposals', label: 'Proposals' },
          { id: 'document-library', label: 'Library' }
        ]
      },
      { 
        id: 'schedules', 
        icon: CalendarDays, 
        label: 'Calendar',
        subItems: [
          { id: 'all-events', label: 'All Events' },
          { id: 'meetings', label: 'Meetings' },
          { id: 'appointments', label: 'Appointments' },
          { id: 'calendar-sync', label: 'Calendar Sync' }
        ]
      },
      { 
        id: 'reports', 
        icon: BarChart3, 
        label: 'Reports',
        subItems: [
          { id: 'all-reports', label: 'All Reports' },
          { id: 'sales-reports', label: 'Sales Reports' },
          { id: 'custom-reports', label: 'Custom Reports' },
          { id: 'scheduled-reports', label: 'Scheduled Reports' },
          { id: 'export-reports', label: 'Export Reports' }
        ]
      }
    ];

    return (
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
          {menuItems.map(item => (
            <div key={item.id} className="mb-2">
              <button
                onClick={() => {
                  if (sidebarOpen && item.subItems) {
                    setExpandedMenu(expandedMenu === item.id ? null : item.id);
                  } else {
                    setCurrentView(item.id);
                  }
                }}
                className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                  currentView === item.id ? 'bg-blue-700 shadow-lg' : 'hover:bg-blue-700/50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <item.icon size={20} />
                  {sidebarOpen && <span className="font-medium">{item.label}</span>}
                </div>
                {sidebarOpen && item.subItems && (
                  <span className="text-xs">{expandedMenu === item.id ? '▼' : '▶'}</span>
                )}
              </button>
              
              {sidebarOpen && expandedMenu === item.id && item.subItems && (
                <div className="ml-4 mt-1 space-y-1">
                  {item.subItems.map(subItem => (
                    <button
                      key={subItem.id}
                      onClick={() => setCurrentView(subItem.id)}
                      className={`w-full text-left text-sm p-2 pl-8 rounded transition-colors ${
                        currentView === subItem.id ? 'bg-blue-600' : 'hover:bg-blue-700/30'
                      }`}
                    >
                      {subItem.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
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
  };

  const Header = () => (
    <div className="bg-white shadow-md p-4 flex items-center justify-between mb-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 capitalize">
          {currentView.replace(/-/g, ' ')}
        </h2>
      </div>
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
        <h3 className="text-xl font-bold text-gray-800 mb-4">Customer Status Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie 
              data={customerStatusData} 
              cx="50%" 
              cy="50%" 
              labelLine={false} 
              label={(entry) => `${entry.name}: ${entry.value}`} 
              outerRadius={100} 
              dataKey="value"
            >
              {customerStatusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  const RemindersView = () => (
    <div>
      <div className="bg-white rounded-lg shadow-md p-4 mb-6 flex justify-between items-center">
        <div className="relative">
          <input
            type="text"
            placeholder="Search reminders..."
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
          />
          <svg className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          <span className="text-xl">+</span>
          <span>Add New</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Time</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Priority</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            <tr className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm font-medium text-gray-900">Team Meeting</td>
              <td className="px-6 py-4 text-sm text-gray-600">2024-12-13</td>
              <td className="px-6 py-4 text-sm text-gray-600">10:00 AM</td>
              <td className="px-6 py-4">
                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">MEETING</span>
              </td>
              <td className="px-6 py-4">
                <span className="text-xs font-semibold text-orange-600">HIGH</span>
              </td>
              <td className="px-6 py-4 flex space-x-3">
                <button className="text-blue-600 hover:text-blue-900">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </button>
                <button className="text-green-600 hover:text-green-900">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button className="text-red-600 hover:text-red-900">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm font-medium text-gray-900">Contract Renewal</td>
              <td className="px-6 py-4 text-sm text-gray-600">2024-12-15</td>
              <td className="px-6 py-4 text-sm text-gray-600">09:00 AM</td>
              <td className="px-6 py-4">
                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">DEADLINE</span>
              </td>
              <td className="px-6 py-4">
                <span className="text-xs font-semibold text-red-600">URGENT</span>
              </td>
              <td className="px-6 py-4 flex space-x-3">
                <button className="text-blue-600 hover:text-blue-900">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </button>
                <button className="text-green-600 hover:text-green-900">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button className="text-red-600 hover:text-red-900">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm font-medium text-gray-900">Follow-up Call</td>
              <td className="px-6 py-4 text-sm text-gray-600">2024-12-14</td>
              <td className="px-6 py-4 text-sm text-gray-600">02:00 PM</td>
              <td className="px-6 py-4">
                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800">CALL</span>
              </td>
              <td className="px-6 py-4">
                <span className="text-xs font-semibold text-yellow-600">MEDIUM</span>
              </td>
              <td className="px-6 py-4 flex space-x-3">
                <button className="text-blue-600 hover:text-blue-900">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </button>
                <button className="text-green-600 hover:text-green-900">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button className="text-red-600 hover:text-red-900">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  const PlaceholderView = ({ title }) => (
    <div className="bg-white rounded-lg shadow-md p-8 text-center">
      <h3 className="text-2xl font-bold text-gray-800 mb-4">{title}</h3>
      <p className="text-gray-600">This section is under development. Content will be available soon.</p>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <Header />
        <div className="p-6">
          {currentView === 'dashboard' && <DashboardView />}
          {(currentView === 'all-reminders' || currentView === 'reminders') && <RemindersView />}
          {currentView !== 'dashboard' && currentView !== 'all-reminders' && currentView !== 'reminders' && <PlaceholderView title={currentView.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} />}
        </div>
      </div>
    </div>
  );
}