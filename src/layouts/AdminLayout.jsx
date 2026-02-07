import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard,
    Users,
    FileSearch,
    Building2,
    Settings2,
    Award,
    Camera,
    BarChart3,
    Activity,
    LogOut,
    Brain,
    Bell,
    Search,
    Menu,
    X,
    ChevronDown
} from 'lucide-react';
import { useState } from 'react';
import Chatbot from '../components/Chatbot/Chatbot';
import './AdminLayout.css';

const navItems = [
    { path: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
    { path: '/admin/users', icon: Users, label: 'User Management' },
    { path: '/admin/resume-screening', icon: FileSearch, label: 'Resume Screening' },
    { path: '/admin/drives', icon: Building2, label: 'Drive Management' },
    { path: '/admin/tests', icon: Settings2, label: 'Test Configuration' },
    { path: '/admin/decisions', icon: Award, label: 'Decision Panel' },
    { path: '/admin/attendance', icon: Camera, label: 'Attendance Monitor' },
    { path: '/admin/sentiment', icon: BarChart3, label: 'Sentiment Analytics' },
    { path: '/admin/system', icon: Activity, label: 'System Logs' },
];

export default function AdminLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [showChatbot, setShowChatbot] = useState(false);
    const [showProfileMenu, setShowProfileMenu] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const getInitials = (name) => {
        return name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'A';
    };

    return (
        <div className="admin-layout">
            {/* Sidebar */}
            <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <div className="brand">
                        <Brain size={28} />
                        <span>IntelliHire</span>
                    </div>
                    <button className="close-sidebar" onClick={() => setSidebarOpen(false)}>
                        <X size={20} />
                    </button>
                </div>

                <div className="admin-badge">
                    <span>Admin Panel</span>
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
            <div className="admin-main">
                {/* Top Navbar */}
                <header className="admin-navbar">
                    <div className="navbar-left">
                        <button className="menu-toggle" onClick={() => setSidebarOpen(true)}>
                            <Menu size={24} />
                        </button>
                        <div className="search-box">
                            <Search size={18} />
                            <input type="text" placeholder="Search users, drives, results..." />
                        </div>
                    </div>

                    <div className="navbar-right">
                        <button className="navbar-btn notification-btn">
                            <Bell size={20} />
                            <span className="notification-badge">3</span>
                        </button>

                        <div className="profile-dropdown">
                            <button
                                className="profile-trigger"
                                onClick={() => setShowProfileMenu(!showProfileMenu)}
                            >
                                <div className="avatar">
                                    {getInitials(user?.name)}
                                </div>
                                <div className="profile-info">
                                    <span className="profile-name">{user?.name}</span>
                                    <span className="profile-role">Administrator</span>
                                </div>
                                <ChevronDown size={16} />
                            </button>

                            {showProfileMenu && (
                                <div className="profile-menu">
                                    <button className="menu-item" onClick={handleLogout}>
                                        <LogOut size={16} />
                                        <span>Logout</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="admin-content">
                    <Outlet />
                </main>
            </div>

            {/* AI Chatbot */}
            <Chatbot
                isOpen={showChatbot}
                onToggle={() => setShowChatbot(!showChatbot)}
                role="admin"
            />
        </div>
    );
}
