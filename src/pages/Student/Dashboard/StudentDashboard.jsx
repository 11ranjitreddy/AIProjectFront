import { useAuth } from '../../../context/AuthContext';
import {
    FileText,
    Building2,
    ClipboardCheck,
    Award,
    TrendingUp,
    Calendar,
    Bell,
    ArrowRight,
    CheckCircle2,
    Clock,
    AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import './StudentDashboard.css';

export default function StudentDashboard() {
    const { user } = useAuth();

    const stats = [
        {
            label: 'Resume Score',
            value: '78%',
            icon: FileText,
            color: 'blue',
            trend: '+5% from last update'
        },
        {
            label: 'Eligible Drives',
            value: '5',
            icon: Building2,
            color: 'green',
            trend: 'Out of 8 active'
        },
        {
            label: 'Tests Completed',
            value: '3',
            icon: ClipboardCheck,
            color: 'purple',
            trend: '2 pending'
        },
        {
            label: 'Selection Status',
            value: 'Shortlisted',
            icon: Award,
            color: 'orange',
            trend: 'For TechCorp'
        },
    ];

    const upcomingEvents = [
        { id: 1, title: 'TechCorp Technical Test', date: 'Feb 12, 2026', time: '10:00 AM', type: 'test' },
        { id: 2, title: 'DataSoft AI Interview', date: 'Feb 15, 2026', time: '2:00 PM', type: 'interview' },
        { id: 3, title: 'CloudNet Drive Deadline', date: 'Feb 18, 2026', time: '11:59 PM', type: 'deadline' },
    ];

    const recentActivity = [
        { id: 1, action: 'Resume analyzed', result: 'Score improved to 78%', time: '2 hours ago', status: 'success' },
        { id: 2, action: 'Applied to TechCorp', result: 'Application submitted', time: '1 day ago', status: 'success' },
        { id: 3, action: 'Mock Interview', result: 'Scored 72/100', time: '2 days ago', status: 'warning' },
        { id: 4, action: 'Python Quiz', result: 'Passed with 85%', time: '3 days ago', status: 'success' },
    ];

    const skillsToImprove = [
        { skill: 'System Design', priority: 'high' },
        { skill: 'TypeScript', priority: 'medium' },
        { skill: 'AWS Services', priority: 'medium' },
        { skill: 'Data Structures', priority: 'low' },
    ];

    return (
        <div className="student-dashboard">
            {/* Welcome Section */}
            <div className="welcome-section">
                <div className="welcome-content">
                    <h1>Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
                    <p>Here's what's happening with your placement journey today.</p>
                </div>
                <div className="quick-actions">
                    <Link to="/student/resume" className="quick-action-btn primary">
                        <FileText size={18} />
                        Update Resume
                    </Link>
                    <Link to="/student/drives" className="quick-action-btn secondary">
                        <Building2 size={18} />
                        View Drives
                    </Link>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <div key={index} className={`stat-card ${stat.color}`}>
                        <div className="stat-icon">
                            <stat.icon size={24} />
                        </div>
                        <div className="stat-info">
                            <span className="stat-value">{stat.value}</span>
                            <span className="stat-label">{stat.label}</span>
                            <span className="stat-trend">
                                <TrendingUp size={14} />
                                {stat.trend}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="dashboard-grid">
                {/* Upcoming Events */}
                <div className="dashboard-card">
                    <div className="card-header">
                        <h3><Calendar size={20} /> Upcoming Events</h3>
                        <Link to="/student/drives" className="view-all">
                            View All <ArrowRight size={16} />
                        </Link>
                    </div>
                    <div className="card-body">
                        <div className="events-list">
                            {upcomingEvents.map((event) => (
                                <div key={event.id} className={`event-item ${event.type}`}>
                                    <div className="event-date">
                                        <span className="date">{event.date.split(',')[0].split(' ')[1]}</span>
                                        <span className="month">{event.date.split(',')[0].split(' ')[0]}</span>
                                    </div>
                                    <div className="event-details">
                                        <span className="event-title">{event.title}</span>
                                        <span className="event-time">
                                            <Clock size={14} /> {event.time}
                                        </span>
                                    </div>
                                    <span className={`event-badge ${event.type}`}>
                                        {event.type === 'test' ? 'Test' : event.type === 'interview' ? 'Interview' : 'Deadline'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="dashboard-card">
                    <div className="card-header">
                        <h3><Bell size={20} /> Recent Activity</h3>
                    </div>
                    <div className="card-body">
                        <div className="activity-list">
                            {recentActivity.map((activity) => (
                                <div key={activity.id} className="activity-item">
                                    <div className={`activity-icon ${activity.status}`}>
                                        {activity.status === 'success' ? (
                                            <CheckCircle2 size={16} />
                                        ) : (
                                            <AlertCircle size={16} />
                                        )}
                                    </div>
                                    <div className="activity-content">
                                        <span className="activity-action">{activity.action}</span>
                                        <span className="activity-result">{activity.result}</span>
                                    </div>
                                    <span className="activity-time">{activity.time}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Skills to Improve */}
                <div className="dashboard-card skills-card">
                    <div className="card-header">
                        <h3><TrendingUp size={20} /> Skills to Improve</h3>
                        <span className="ai-badge">AI Suggested</span>
                    </div>
                    <div className="card-body">
                        <div className="skills-list">
                            {skillsToImprove.map((item, index) => (
                                <div key={index} className={`skill-item ${item.priority}`}>
                                    <span className="skill-name">{item.skill}</span>
                                    <span className={`priority-badge ${item.priority}`}>
                                        {item.priority === 'high' ? 'High Priority' : item.priority === 'medium' ? 'Medium' : 'Low'}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <Link to="/student/resume" className="improve-btn">
                            Get Improvement Tips <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>

                {/* Eligibility Overview */}
                <div className="dashboard-card eligibility-card">
                    <div className="card-header">
                        <h3><Building2 size={20} /> Eligibility Overview</h3>
                    </div>
                    <div className="card-body">
                        <div className="eligibility-summary">
                            <div className="eligibility-chart">
                                <svg viewBox="0 0 100 100">
                                    <circle className="bg" cx="50" cy="50" r="40" />
                                    <circle className="progress" cx="50" cy="50" r="40"
                                        style={{ strokeDasharray: '251.2', strokeDashoffset: '88' }} />
                                </svg>
                                <div className="chart-center">
                                    <span className="chart-value">5/8</span>
                                    <span className="chart-label">Eligible</span>
                                </div>
                            </div>
                            <div className="eligibility-breakdown">
                                <div className="breakdown-item eligible">
                                    <CheckCircle2 size={16} />
                                    <span>5 Drives Eligible</span>
                                </div>
                                <div className="breakdown-item not-eligible">
                                    <AlertCircle size={16} />
                                    <span>3 Need Improvement</span>
                                </div>
                            </div>
                        </div>
                        <Link to="/student/drives" className="view-drives-btn">
                            View All Drives <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
