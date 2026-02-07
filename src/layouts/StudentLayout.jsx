import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard,
    User,
    FileText,
    Building2,
    ClipboardCheck,
    MessageSquare,
    Award,
    Calendar,
    LogOut,
    Brain,
    Bell,
    Search,
    Menu,
    X
} from 'lucide-react';
import { useState } from 'react';
import Chatbot from '../components/Chatbot/Chatbot';
import './StudentLayout.css';

const navItems = [
    { path: '/student', icon: LayoutDashboard, label: 'Dashboard', end: true },
    { path: '/student/profile', icon: User, label: 'My Profile' },
    { path: '/student/resume', icon: FileText, label: 'Resume Analysis' },
    { path: '/student/drives', icon: Building2, label: 'Company Drives' },
    { path: '/student/tests', icon: ClipboardCheck, label: 'Online Tests' },
    { path: '/student/interview', icon: MessageSquare, label: 'AI Interview' },
    { path: '/student/results', icon: Award, label: 'Results' },
    { path: '/student/attendance', icon: Calendar, label: 'Attendance' },
];

export default function StudentLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [showChatbot, setShowChatbot] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const getInitials = (name) => {
        return name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U';
    };

    return (
        <div className="student-layout">
            {/* Sidebar */}
            <aside className={`student-sidebar ${sidebarOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <div className="brand">
                        <Brain size={28} />
                        <span>IntelliHire</span>
                    </div>
                    <button className="close-sidebar" onClick={() => setSidebarOpen(false)}>
                        <X size={20} />
                    </button>
                </div>

                <nav className="sidebar-nav">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.end}
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                            onClick={() => setSidebarOpen(false)}
                        >
                            <item.icon size={20} />
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <div className="user-card">
                        <div className="avatar">
                            {getInitials(user?.name)}
                        </div>
                        <div className="user-info">
                            <span className="user-name">{user?.name}</span>
                            <span className="user-role">Student</span>
                        </div>
                    </div>
                    <button className="logout-btn" onClick={handleLogout}>
                        <LogOut size={18} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Overlay for mobile */}
            {sidebarOpen && (
                <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
            )}

            {/* Main Content */}
            <div className="student-main">
                {/* Top Navbar */}
                <header className="student-navbar">
                    <div className="navbar-left">
                        <button className="menu-toggle" onClick={() => setSidebarOpen(true)}>
                            <Menu size={24} />
                        </button>
                        <div className="search-box">
                            <Search size={18} />
                            <input type="text" placeholder="Search..." />
                        </div>
                    </div>

                    <div className="navbar-right">
                        <button className="navbar-btn notification-btn">
                            <Bell size={20} />
                            <span className="notification-dot"></span>
                        </button>
                        <div className="navbar-user">
                            <div className="avatar avatar-sm">
                                {getInitials(user?.name)}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="student-content">
                    <Outlet />
                </main>
            </div>

            {/* AI Chatbot */}
            <Chatbot
                isOpen={showChatbot}
                onToggle={() => setShowChatbot(!showChatbot)}
                role="student"
            />
        </div>
    );
}
