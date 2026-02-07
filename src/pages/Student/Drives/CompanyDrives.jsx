import { useState } from 'react';
import {
    Building2,
    Search,
    Filter,
    CheckCircle2,
    XCircle,
    Clock,
    MapPin,
    Briefcase,
    DollarSign,
    ArrowRight,
    Star
} from 'lucide-react';
import './CompanyDrives.css';

const drives = [
    {
        id: 1,
        company: 'TechCorp Solutions',
        logo: 'TC',
        role: 'Frontend Developer',
        location: 'Bangalore, India',
        salary: '12-18 LPA',
        skills: ['React', 'JavaScript', 'TypeScript', 'CSS'],
        cutoff: 75,
        deadline: 'Feb 15, 2026',
        status: 'open',
        eligible: true,
        applied: false
    },
    {
        id: 2,
        company: 'DataSoft Inc',
        logo: 'DS',
        role: 'Full Stack Engineer',
        location: 'Hyderabad, India',
        salary: '10-15 LPA',
        skills: ['Node.js', 'React', 'MongoDB', 'AWS'],
        cutoff: 70,
        deadline: 'Feb 20, 2026',
        status: 'open',
        eligible: true,
        applied: true
    },
    {
        id: 3,
        company: 'CloudNet Systems',
        logo: 'CN',
        role: 'Software Engineer',
        location: 'Mumbai, India',
        salary: '8-12 LPA',
        skills: ['Python', 'Django', 'PostgreSQL'],
        cutoff: 72,
        deadline: 'Feb 18, 2026',
        status: 'open',
        eligible: true,
        applied: false
    },
    {
        id: 4,
        company: 'AI Dynamics',
        logo: 'AI',
        role: 'ML Engineer',
        location: 'Pune, India',
        salary: '15-22 LPA',
        skills: ['Python', 'TensorFlow', 'PyTorch', 'MLOps'],
        cutoff: 82,
        deadline: 'Feb 25, 2026',
        status: 'open',
        eligible: false,
        applied: false
    },
    {
        id: 5,
        company: 'SecureBank Tech',
        logo: 'SB',
        role: 'Backend Developer',
        location: 'Chennai, India',
        salary: '9-14 LPA',
        skills: ['Java', 'Spring Boot', 'MySQL'],
        cutoff: 80,
        deadline: 'Feb 12, 2026',
        status: 'closing',
        eligible: false,
        applied: false
    }
];

export default function CompanyDrives() {
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('all');

    const filteredDrives = drives.filter(drive => {
        const matchesSearch = drive.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
            drive.role.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filter === 'all' ||
            (filter === 'eligible' && drive.eligible) ||
            (filter === 'applied' && drive.applied);
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="company-drives-page">
            <div className="page-header">
                <div>
                    <h1>Company Drives</h1>
                    <p>Explore opportunities and apply to company drives</p>
                </div>
                <div className="stats-summary">
                    <div className="stat-item">
                        <span className="stat-value">{drives.length}</span>
                        <span className="stat-label">Active Drives</span>
                    </div>
                    <div className="stat-item eligible">
                        <span className="stat-value">{drives.filter(d => d.eligible).length}</span>
                        <span className="stat-label">Eligible</span>
                    </div>
                    <div className="stat-item applied">
                        <span className="stat-value">{drives.filter(d => d.applied).length}</span>
                        <span className="stat-label">Applied</span>
                    </div>
                </div>
            </div>

            <div className="filters-bar">
                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search companies or roles..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="filter-buttons">
                    <button
                        className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        All Drives
                    </button>
                    <button
                        className={`filter-btn ${filter === 'eligible' ? 'active' : ''}`}
                        onClick={() => setFilter('eligible')}
                    >
                        <CheckCircle2 size={16} /> Eligible
                    </button>
                    <button
                        className={`filter-btn ${filter === 'applied' ? 'active' : ''}`}
                        onClick={() => setFilter('applied')}
                    >
                        <Star size={16} /> Applied
                    </button>
                </div>
            </div>

            <div className="drives-grid">
                {filteredDrives.map((drive) => (
                    <div key={drive.id} className={`drive-card ${!drive.eligible ? 'not-eligible' : ''}`}>
                        <div className="drive-header">
                            <div className="company-logo">{drive.logo}</div>
                            <div className="company-info">
                                <h3>{drive.company}</h3>
                                <span className="role">{drive.role}</span>
                            </div>
                            {drive.applied && (
                                <span className="applied-badge">Applied</span>
                            )}
                        </div>

                        <div className="drive-details">
                            <div className="detail-row">
                                <MapPin size={16} />
                                <span>{drive.location}</span>
                            </div>
                            <div className="detail-row">
                                <DollarSign size={16} />
                                <span>{drive.salary}</span>
                            </div>
                            <div className="detail-row">
                                <Clock size={16} />
                                <span>Deadline: {drive.deadline}</span>
                            </div>
                        </div>

                        <div className="skills-required">
                            <span className="label">Required Skills:</span>
                            <div className="skill-tags">
                                {drive.skills.map((skill, i) => (
                                    <span key={i} className="skill-tag">{skill}</span>
                                ))}
                            </div>
                        </div>

                        <div className="eligibility-section">
                            <div className={`eligibility-status ${drive.eligible ? 'eligible' : 'not-eligible'}`}>
                                {drive.eligible ? (
                                    <>
                                        <CheckCircle2 size={16} />
                                        <span>You're Eligible</span>
                                    </>
                                ) : (
                                    <>
                                        <XCircle size={16} />
                                        <span>Resume Score Below {drive.cutoff}%</span>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="drive-actions">
                            {drive.applied ? (
                                <button className="view-status-btn">
                                    View Application <ArrowRight size={16} />
                                </button>
                            ) : drive.eligible ? (
                                <button className="apply-btn">
                                    Apply Now <ArrowRight size={16} />
                                </button>
                            ) : (
                                <button className="improve-btn">
                                    Improve Resume <ArrowRight size={16} />
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
