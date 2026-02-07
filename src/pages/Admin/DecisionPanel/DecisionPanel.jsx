import {
    Award,
    CheckCircle2,
    XCircle,
    Clock,
    Download,
    Filter,
    TrendingUp,
    Users
} from 'lucide-react';
import './DecisionPanel.css';

const candidates = [
    { id: 1, name: 'Arjun Sharma', drive: 'TechCorp', resumeScore: 85, testScore: 78, interviewScore: 82, overall: 82, status: 'pending' },
    { id: 2, name: 'Priya Patel', drive: 'TechCorp', resumeScore: 78, testScore: 85, interviewScore: 75, overall: 79, status: 'selected' },
    { id: 3, name: 'Rahul Kumar', drive: 'DataSoft', resumeScore: 92, testScore: 88, interviewScore: 90, overall: 90, status: 'selected' },
    { id: 4, name: 'Sneha Reddy', drive: 'TechCorp', resumeScore: 65, testScore: 72, interviewScore: 68, overall: 68, status: 'rejected' },
    { id: 5, name: 'Vikram Singh', drive: 'CloudNet', resumeScore: 75, testScore: 80, interviewScore: 78, overall: 78, status: 'pending' },
    { id: 6, name: 'Anita Desai', drive: 'DataSoft', resumeScore: 88, testScore: 82, interviewScore: 85, overall: 85, status: 'selected' },
];

export default function DecisionPanel() {
    const stats = {
        total: candidates.length,
        selected: candidates.filter(c => c.status === 'selected').length,
        rejected: candidates.filter(c => c.status === 'rejected').length,
        pending: candidates.filter(c => c.status === 'pending').length
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'selected':
                return <span className="status-badge selected"><CheckCircle2 size={12} /> Selected</span>;
            case 'rejected':
                return <span className="status-badge rejected"><XCircle size={12} /> Rejected</span>;
            case 'pending':
                return <span className="status-badge pending"><Clock size={12} /> Pending</span>;
            default:
                return null;
        }
    };

    return (
        <div className="decision-panel-page">
            <div className="page-header">
                <div>
                    <h1>Decision Panel</h1>
                    <p>Review and finalize candidate selections</p>
                </div>
                <button className="export-btn">
                    <Download size={18} />
                    Export Results
                </button>
            </div>

            {/* Stats */}
            <div className="decision-stats">
                <div className="stat-card total">
                    <Users size={24} />
                    <div>
                        <span className="value">{stats.total}</span>
                        <span className="label">Total Candidates</span>
                    </div>
                </div>
                <div className="stat-card selected">
                    <CheckCircle2 size={24} />
                    <div>
                        <span className="value">{stats.selected}</span>
                        <span className="label">Selected</span>
                    </div>
                </div>
                <div className="stat-card rejected">
                    <XCircle size={24} />
                    <div>
                        <span className="value">{stats.rejected}</span>
                        <span className="label">Rejected</span>
                    </div>
                </div>
                <div className="stat-card pending">
                    <Clock size={24} />
                    <div>
                        <span className="value">{stats.pending}</span>
                        <span className="label">Pending</span>
                    </div>
                </div>
            </div>

            {/* Candidates Table */}
            <div className="table-container">
                <div className="table-header">
                    <h3><Award size={20} /> Candidate Results</h3>
                    <button className="filter-btn"><Filter size={16} /> Filter</button>
                </div>
                <table className="results-table">
                    <thead>
                        <tr>
                            <th>Candidate</th>
                            <th>Drive</th>
                            <th>Resume</th>
                            <th>Test</th>
                            <th>Interview</th>
                            <th>Overall</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {candidates.map((candidate) => (
                            <tr key={candidate.id} className={candidate.status}>
                                <td>
                                    <div className="candidate-cell">
                                        <div className="avatar">{candidate.name.split(' ').map(n => n[0]).join('')}</div>
                                        <span>{candidate.name}</span>
                                    </div>
                                </td>
                                <td>{candidate.drive}</td>
                                <td><span className={`score ${candidate.resumeScore >= 80 ? 'high' : candidate.resumeScore >= 60 ? 'medium' : 'low'}`}>{candidate.resumeScore}</span></td>
                                <td><span className={`score ${candidate.testScore >= 80 ? 'high' : candidate.testScore >= 60 ? 'medium' : 'low'}`}>{candidate.testScore}</span></td>
                                <td><span className={`score ${candidate.interviewScore >= 80 ? 'high' : candidate.interviewScore >= 60 ? 'medium' : 'low'}`}>{candidate.interviewScore}</span></td>
                                <td><span className={`overall-score ${candidate.overall >= 80 ? 'high' : candidate.overall >= 60 ? 'medium' : 'low'}`}>{candidate.overall}%</span></td>
                                <td>{getStatusBadge(candidate.status)}</td>
                                <td>
                                    {candidate.status === 'pending' && (
                                        <div className="action-btns">
                                            <button className="select-btn"><CheckCircle2 size={14} /></button>
                                            <button className="reject-btn"><XCircle size={14} /></button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
