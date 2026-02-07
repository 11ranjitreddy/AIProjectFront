import { useState } from 'react';
import {
    Search,
    Filter,
    FileText,
    CheckCircle2,
    XCircle,
    Eye,
    Download,
    ThumbsUp,
    ThumbsDown,
    Sparkles
} from 'lucide-react';
import './ResumeScreening.css';

const candidates = [
    {
        id: 1,
        name: 'Arjun Sharma',
        email: 'arjun.s@college.edu',
        department: 'CSE',
        drive: 'TechCorp Solutions',
        score: 85,
        skills: ['React', 'JavaScript', 'Node.js'],
        status: 'pending'
    },
    {
        id: 2,
        name: 'Priya Patel',
        email: 'priya.p@college.edu',
        department: 'IT',
        drive: 'TechCorp Solutions',
        score: 78,
        skills: ['Python', 'Django', 'SQL'],
        status: 'shortlisted'
    },
    {
        id: 3,
        name: 'Rahul Kumar',
        email: 'rahul.k@college.edu',
        department: 'CSE',
        drive: 'DataSoft Inc',
        score: 92,
        skills: ['Java', 'Spring Boot', 'AWS'],
        status: 'shortlisted'
    },
    {
        id: 4,
        name: 'Sneha Reddy',
        email: 'sneha.r@college.edu',
        department: 'ECE',
        drive: 'TechCorp Solutions',
        score: 65,
        skills: ['C++', 'Embedded'],
        status: 'rejected'
    },
    {
        id: 5,
        name: 'Vikram Singh',
        email: 'vikram.s@college.edu',
        department: 'ME',
        drive: 'CloudNet Systems',
        score: 71,
        skills: ['MATLAB', 'Python'],
        status: 'pending'
    },
];

export default function ResumeScreening() {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedCandidate, setSelectedCandidate] = useState(null);

    const filteredCandidates = candidates.filter(candidate => {
        const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = statusFilter === 'all' || candidate.status === statusFilter;
        return matchesSearch && matchesFilter;
    });

    const getScoreColor = (score) => {
        if (score >= 80) return 'high';
        if (score >= 60) return 'medium';
        return 'low';
    };

    return (
        <div className="resume-screening-page">
            <div className="page-header">
                <div>
                    <h1>Resume Screening</h1>
                    <p>AI-powered resume analysis and shortlisting</p>
                </div>
                <div className="header-stats">
                    <div className="stat">
                        <span className="value">127</span>
                        <span className="label">Total</span>
                    </div>
                    <div className="stat shortlisted">
                        <span className="value">45</span>
                        <span className="label">Shortlisted</span>
                    </div>
                    <div className="stat pending">
                        <span className="value">62</span>
                        <span className="label">Pending</span>
                    </div>
                </div>
            </div>

            <div className="filters-bar">
                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search candidates..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="filter-buttons">
                    <button
                        className={`filter-btn ${statusFilter === 'all' ? 'active' : ''}`}
                        onClick={() => setStatusFilter('all')}
                    >
                        All
                    </button>
                    <button
                        className={`filter-btn ${statusFilter === 'pending' ? 'active' : ''}`}
                        onClick={() => setStatusFilter('pending')}
                    >
                        Pending
                    </button>
                    <button
                        className={`filter-btn ${statusFilter === 'shortlisted' ? 'active' : ''}`}
                        onClick={() => setStatusFilter('shortlisted')}
                    >
                        Shortlisted
                    </button>
                    <button
                        className={`filter-btn ${statusFilter === 'rejected' ? 'active' : ''}`}
                        onClick={() => setStatusFilter('rejected')}
                    >
                        Rejected
                    </button>
                </div>
            </div>

            <div className="screening-content">
                <div className="candidates-list">
                    {filteredCandidates.map((candidate) => (
                        <div
                            key={candidate.id}
                            className={`candidate-card ${selectedCandidate?.id === candidate.id ? 'selected' : ''}`}
                            onClick={() => setSelectedCandidate(candidate)}
                        >
                            <div className="candidate-header">
                                <div className="candidate-avatar">{candidate.name.split(' ').map(n => n[0]).join('')}</div>
                                <div className="candidate-info">
                                    <h4>{candidate.name}</h4>
                                    <span>{candidate.department} • {candidate.drive}</span>
                                </div>
                                <div className={`score-badge ${getScoreColor(candidate.score)}`}>
                                    {candidate.score}
                                </div>
                            </div>

                            <div className="candidate-skills">
                                {candidate.skills.map((skill, i) => (
                                    <span key={i} className="skill-tag">{skill}</span>
                                ))}
                            </div>

                            <div className="candidate-footer">
                                <span className={`status-tag ${candidate.status}`}>
                                    {candidate.status === 'shortlisted' && <CheckCircle2 size={12} />}
                                    {candidate.status === 'rejected' && <XCircle size={12} />}
                                    {candidate.status}
                                </span>
                                {candidate.status === 'pending' && (
                                    <div className="action-btns">
                                        <button className="approve-btn"><ThumbsUp size={14} /></button>
                                        <button className="reject-btn"><ThumbsDown size={14} /></button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Resume Preview Panel */}
                {selectedCandidate ? (
                    <div className="preview-panel">
                        <div className="preview-header">
                            <h3>Resume Preview</h3>
                            <div className="preview-actions">
                                <button className="preview-btn"><Eye size={16} /> View Full</button>
                                <button className="preview-btn"><Download size={16} /> Download</button>
                            </div>
                        </div>

                        <div className="preview-content">
                            <div className="candidate-profile">
                                <div className="profile-avatar">{selectedCandidate.name.split(' ').map(n => n[0]).join('')}</div>
                                <h2>{selectedCandidate.name}</h2>
                                <p>{selectedCandidate.email}</p>
                            </div>

                            <div className="ai-analysis">
                                <h4><Sparkles size={16} /> AI Analysis</h4>
                                <div className="analysis-score">
                                    <div className="score-ring">
                                        <svg viewBox="0 0 36 36">
                                            <path
                                                className="bg"
                                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                            />
                                            <path
                                                className="progress"
                                                strokeDasharray={`${selectedCandidate.score}, 100`}
                                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                            />
                                        </svg>
                                        <span className="score-text">{selectedCandidate.score}</span>
                                    </div>
                                    <div className="score-details">
                                        <div className="detail-item">
                                            <span className="label">Skills Match</span>
                                            <div className="progress-bar"><div style={{ width: '78%' }}></div></div>
                                        </div>
                                        <div className="detail-item">
                                            <span className="label">Experience</span>
                                            <div className="progress-bar"><div style={{ width: '65%' }}></div></div>
                                        </div>
                                        <div className="detail-item">
                                            <span className="label">Education</span>
                                            <div className="progress-bar"><div style={{ width: '90%' }}></div></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="skills-section">
                                <h4>Detected Skills</h4>
                                <div className="skills-list">
                                    {selectedCandidate.skills.map((skill, i) => (
                                        <span key={i} className="skill-badge">{skill}</span>
                                    ))}
                                </div>
                            </div>

                            {selectedCandidate.status === 'pending' && (
                                <div className="decision-section">
                                    <button className="approve-full-btn">
                                        <ThumbsUp size={18} /> Shortlist Candidate
                                    </button>
                                    <button className="reject-full-btn">
                                        <ThumbsDown size={18} /> Reject
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="preview-panel empty">
                        <FileText size={48} />
                        <p>Select a candidate to preview their resume</p>
                    </div>
                )}
            </div>
        </div>
    );
}
