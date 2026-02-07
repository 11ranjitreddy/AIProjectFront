import {
    Users,
    Building2,
    Award,
    TrendingUp,
    TrendingDown,
    FileText,
    Activity,
    BarChart3,
    PieChart
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    PieChart as RechartsPieChart,
    Pie,
    Cell
} from 'recharts';
import './AdminDashboard.css';

const kpiData = [
    {
        label: 'Total Students',
        value: '2,847',
        change: '+12%',
        trend: 'up',
        icon: Users,
        color: 'blue'
    },
    {
        label: 'Active Drives',
        value: '8',
        change: '+2',
        trend: 'up',
        icon: Building2,
        color: 'purple'
    },
    {
        label: 'Shortlisted',
        value: '342',
        change: '+28%',
        trend: 'up',
        icon: Award,
        color: 'green'
    },
    {
        label: 'Avg Resume Score',
        value: '72.4',
        change: '-2.1',
        trend: 'down',
        icon: FileText,
        color: 'orange'
    },
];

const attendanceData = [
    { day: 'Mon', attendance: 94 },
    { day: 'Tue', attendance: 88 },
    { day: 'Wed', attendance: 92 },
    { day: 'Thu', attendance: 96 },
    { day: 'Fri', attendance: 85 },
    { day: 'Sat', attendance: 78 },
    { day: 'Sun', attendance: 45 },
];

const selectionData = [
    { month: 'Sep', selected: 45, rejected: 120 },
    { month: 'Oct', selected: 62, rejected: 98 },
    { month: 'Nov', selected: 58, rejected: 112 },
    { month: 'Dec', selected: 71, rejected: 89 },
    { month: 'Jan', selected: 85, rejected: 95 },
    { month: 'Feb', selected: 42, rejected: 38 },
];

const sentimentData = [
    { name: 'Positive', value: 62, color: '#22c55e' },
    { name: 'Neutral', value: 25, color: '#f59e0b' },
    { name: 'Negative', value: 13, color: '#ef4444' },
];

const recentActivity = [
    { id: 1, action: 'New drive created', detail: 'TechCorp - Frontend Dev', time: '10 min ago' },
    { id: 2, action: 'Resume screening completed', detail: '45 candidates shortlisted', time: '1 hour ago' },
    { id: 3, action: 'Interview scheduled', detail: 'DataSoft batch - 28 students', time: '2 hours ago' },
    { id: 4, action: 'Test results published', detail: 'CloudNet Technical Test', time: '4 hours ago' },
];

export default function AdminDashboard() {
    return (
        <div className="admin-dashboard">
            <div className="page-header">
                <div>
                    <h1>Dashboard Overview</h1>
                    <p>Welcome back, Admin. Here's what's happening today.</p>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="kpi-grid">
                {kpiData.map((kpi, index) => (
                    <div key={index} className={`kpi-card ${kpi.color}`}>
                        <div className="kpi-icon">
                            <kpi.icon size={24} />
                        </div>
                        <div className="kpi-content">
                            <span className="kpi-value">{kpi.value}</span>
                            <span className="kpi-label">{kpi.label}</span>
                            <span className={`kpi-change ${kpi.trend}`}>
                                {kpi.trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                                {kpi.change}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Grid */}
            <div className="charts-grid">
                {/* Attendance Trends */}
                <div className="chart-card">
                    <div className="card-header">
                        <h3><BarChart3 size={20} /> Weekly Attendance</h3>
                    </div>
                    <div className="card-body">
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={attendanceData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis dataKey="day" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" />
                                <Tooltip
                                    contentStyle={{
                                        background: '#1e293b',
                                        border: '1px solid #334155',
                                        borderRadius: '8px'
                                    }}
                                />
                                <Bar dataKey="attendance" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Selection Trends */}
                <div className="chart-card">
                    <div className="card-header">
                        <h3><Activity size={20} /> Selection Trends</h3>
                    </div>
                    <div className="card-body">
                        <ResponsiveContainer width="100%" height={250}>
                            <LineChart data={selectionData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis dataKey="month" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" />
                                <Tooltip
                                    contentStyle={{
                                        background: '#1e293b',
                                        border: '1px solid #334155',
                                        borderRadius: '8px'
                                    }}
                                />
                                <Line type="monotone" dataKey="selected" stroke="#22c55e" strokeWidth={2} dot={{ fill: '#22c55e' }} />
                                <Line type="monotone" dataKey="rejected" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444' }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Sentiment Analysis */}
                <div className="chart-card sentiment">
                    <div className="card-header">
                        <h3><PieChart size={20} /> Feedback Sentiment</h3>
                    </div>
                    <div className="card-body">
                        <div className="sentiment-chart">
                            <ResponsiveContainer width="100%" height={200}>
                                <RechartsPieChart>
                                    <Pie
                                        data={sentimentData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={50}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {sentimentData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </RechartsPieChart>
                            </ResponsiveContainer>
                            <div className="sentiment-legend">
                                {sentimentData.map((item, index) => (
                                    <div key={index} className="legend-item">
                                        <span className="legend-dot" style={{ background: item.color }}></span>
                                        <span className="legend-label">{item.name}</span>
                                        <span className="legend-value">{item.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="chart-card activity">
                    <div className="card-header">
                        <h3><Activity size={20} /> Recent Activity</h3>
                    </div>
                    <div className="card-body">
                        <div className="activity-list">
                            {recentActivity.map((activity) => (
                                <div key={activity.id} className="activity-item">
                                    <div className="activity-dot"></div>
                                    <div className="activity-content">
                                        <span className="activity-action">{activity.action}</span>
                                        <span className="activity-detail">{activity.detail}</span>
                                    </div>
                                    <span className="activity-time">{activity.time}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
