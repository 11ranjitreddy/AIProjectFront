import { useState } from 'react';
import {
    Building2,
    Plus,
    Calendar,
    Users,
    DollarSign,
    MapPin,
    Clock,
    MoreVertical,
    Edit2,
    Trash2,
    Eye,
    Play,
    Pause
} from 'lucide-react';
import './DriveManagement.css';

const drives = [
    {
        id: 1,
        company: 'TechCorp Solutions',
        logo: 'TC',
        role: 'Frontend Developer',
        location: 'Bangalore, India',
        salary: '12-18 LPA',
        openings: 25,
        applied: 145,
        shortlisted: 42,
        deadline: 'Feb 15, 2026',
        status: 'active'
    },
    {
        id: 2,
        company: 'DataSoft Inc',
        logo: 'DS',
        role: 'Full Stack Engineer',
        location: 'Hyderabad, India',
        salary: '10-15 LPA',
        openings: 15,
        applied: 98,
        shortlisted: 28,
        deadline: 'Feb 20, 2026',
        status: 'active'
    },
    {
        id: 3,
        company: 'CloudNet Systems',
        logo: 'CN',
        role: 'Software Engineer',
        location: 'Mumbai, India',
        salary: '8-12 LPA',
        openings: 30,
        applied: 210,
        shortlisted: 65,
        deadline: 'Feb 18, 2026',
        status: 'active'
    },
    {
        id: 4,
        company: 'AI Dynamics',
        logo: 'AI',
        role: 'ML Engineer',
        location: 'Pune, India',
        salary: '15-22 LPA',
        openings: 10,
        applied: 78,
        shortlisted: 15,
        deadline: 'Feb 25, 2026',
        status: 'scheduled'
    },
    {
        id: 5,
        company: 'SecureBank Tech',
        logo: 'SB',
        role: 'Backend Developer',
        location: 'Chennai, India',
        salary: '9-14 LPA',
        openings: 20,
        applied: 156,
        shortlisted: 48,
        deadline: 'Jan 30, 2026',
        status: 'completed'
    }
];

export default function DriveManagement() {
    const [filter, setFilter] = useState('all');

    const filteredDrives = drives.filter(drive =>
        filter === 'all' || drive.status === filter
    );

    const getStatusBadge = (status) => {
        switch (status) {
            case 'active':
                return <span className="status-badge active"><Play size={10} /> Active</span>;
            case 'scheduled':
                return <span className="status-badge scheduled"><Clock size={10} /> Scheduled</span>;
            case 'completed':
                return <span className="status-badge completed">Completed</span>;
            case 'paused':
                return <span className="status-badge paused"><Pause size={10} /> Paused</span>;
            default:
                return null;
        }
    };

    return (
        <div className="drive-management-page">
            <div className="page-header">
                <div>
                    <h1>Drive Management</h1>
                    <p>Create and manage company recruitment drives</p>
                </div>
                <button className="create-drive-btn">
                    <Plus size={18} />
                    Create New Drive
                </button>
            </div>

            {/* Stats Cards */}
            <div className="stats-row">
                <div className="stat-card">
                    <div className="stat-icon active">
                        <Building2 size={24} />
                    </div>
                    <div className="stat-content">
                        <span className="stat-value">{drives.filter(d => d.status === 'active').length}</span>
                        <span className="stat-label">Active Drives</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon candidates">
                        <Users size={24} />
                    </div>
                    <div className="stat-content">
                        <span className="stat-value">{drives.reduce((acc, d) => acc + d.applied, 0)}</span>
                        <span className="stat-label">Total Candidates</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon shortlisted">
                        <Users size={24} />
                    </div>
                    <div className="stat-content">
                        <span className="stat-value">{drives.reduce((acc, d) => acc + d.shortlisted, 0)}</span>
                        <span className="stat-label">Shortlisted</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon openings">
                        <DollarSign size={24} />
                    </div>
                    <div className="stat-content">
                        <span className="stat-value">{drives.reduce((acc, d) => acc + d.openings, 0)}</span>
                        <span className="stat-label">Total Openings</span>
                    </div>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="filter-tabs">
                <button
                    className={`tab ${filter === 'all' ? 'active' : ''}`}
                    onClick={() => setFilter('all')}
                >
                    All ({drives.length})
                </button>
                <button
                    className={`tab ${filter === 'active' ? 'active' : ''}`}
                    onClick={() => setFilter('active')}
                >
                    Active ({drives.filter(d => d.status === 'active').length})
                </button>
                <button
                    className={`tab ${filter === 'scheduled' ? 'active' : ''}`}
                    onClick={() => setFilter('scheduled')}
                >
                    Scheduled ({drives.filter(d => d.status === 'scheduled').length})
                </button>
                <button
                    className={`tab ${filter === 'completed' ? 'active' : ''}`}
                    onClick={() => setFilter('completed')}
                >
                    Completed ({drives.filter(d => d.status === 'completed').length})
                </button>
            </div>

            {/* Drives Grid */}
            <div className="drives-grid">
                {filteredDrives.map((drive) => (
                    <div key={drive.id} className="drive-card">
                        <div className="drive-header">
                            <div className="company-logo">{drive.logo}</div>
                            <div className="company-info">
                                <h3>{drive.company}</h3>
                                <span>{drive.role}</span>
                            </div>
                            {getStatusBadge(drive.status)}
                        </div>

                        <div className="drive-details">
                            <div className="detail">
                                <MapPin size={14} />
                                <span>{drive.location}</span>
                            </div>
                            <div className="detail">
                                <DollarSign size={14} />
                                <span>{drive.salary}</span>
                            </div>
                            <div className="detail">
                                <Calendar size={14} />
                                <span>Deadline: {drive.deadline}</span>
                            </div>
                        </div>

                        <div className="drive-stats">
                            <div className="stat">
                                <span className="value">{drive.openings}</span>
                                <span className="label">Openings</span>
                            </div>
                            <div className="stat">
                                <span className="value">{drive.applied}</span>
                                <span className="label">Applied</span>
                            </div>
                            <div className="stat">
                                <span className="value">{drive.shortlisted}</span>
                                <span className="label">Shortlisted</span>
                            </div>
                        </div>

                        <div className="drive-actions">
                            <button className="action-btn view"><Eye size={16} /> View</button>
                            <button className="action-btn edit"><Edit2 size={16} /></button>
                            <button className="action-btn delete"><Trash2 size={16} /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
