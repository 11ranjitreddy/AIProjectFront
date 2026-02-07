import {
    Award,
    FileText,
    ClipboardCheck,
    MessageSquare,
    TrendingUp,
    CheckCircle2,
    XCircle,
    Clock,
    Lightbulb,
    Download
} from 'lucide-react';
import './Results.css';

const overallResults = {
    resumeScore: 78,
    testScore: 85,
    interviewScore: 72,
    finalStatus: 'shortlisted',
    company: 'TechCorp Solutions',
    role: 'Frontend Developer'
};

const companyResults = [
    {
        id: 1,
        company: 'TechCorp Solutions',
        role: 'Frontend Developer',
        resumeScore: 78,
        testScore: 85,
        interviewScore: 72,
        overallScore: 78,
        status: 'shortlisted',
        feedback: 'Strong technical skills. Consider improving system design knowledge.'
    },
    {
        id: 2,
        company: 'DataSoft Inc',
        role: 'Full Stack Engineer',
        resumeScore: 78,
        testScore: 72,
        interviewScore: null,
        overallScore: 75,
        status: 'in-progress',
        feedback: 'Awaiting interview completion.'
    },
    {
        id: 3,
        company: 'CloudNet Systems',
        role: 'Software Engineer',
        resumeScore: 78,
        testScore: 68,
        interviewScore: 65,
        overallScore: 70,
        status: 'waitlisted',
        feedback: 'Good foundation, needs more hands-on project experience.'
    }
];

export default function Results() {
    const getStatusBadge = (status) => {
        switch (status) {
            case 'selected':
                return <span className="status-badge selected"><CheckCircle2 size={14} /> Selected</span>;
            case 'shortlisted':
                return <span className="status-badge shortlisted"><TrendingUp size={14} /> Shortlisted</span>;
            case 'waitlisted':
                return <span className="status-badge waitlisted"><Clock size={14} /> Waitlisted</span>;
            case 'in-progress':
                return <span className="status-badge in-progress"><Clock size={14} /> In Progress</span>;
            case 'rejected':
                return <span className="status-badge rejected"><XCircle size={14} /> Not Selected</span>;
            default:
                return null;
        }
    };

    return (
        <div className="results-page">
            <div className="page-header">
                <div>
                    <h1>Results & Feedback</h1>
                    <p>Track your performance across all evaluations</p>
                </div>
                <button className="download-btn">
                    <Download size={18} />
                    Download Report
                </button>
            </div>

            {/* Overall Score Card */}
            <div className="overall-score-card">
                <div className="score-header">
                    <div className="company-badge">
                        <Award size={24} />
                        <div>
                            <span className="company-name">{overallResults.company}</span>
                            <span className="role-name">{overallResults.role}</span>
                        </div>
                    </div>
                    {getStatusBadge(overallResults.finalStatus)}
                </div>

                <div className="scores-grid">
                    <div className="score-item">
                        <div className="score-icon resume">
                            <FileText size={24} />
                        </div>
                        <div className="score-details">
                            <span className="score-value">{overallResults.resumeScore}/100</span>
                            <span className="score-label">Resume Score</span>
                        </div>
                        <div className="mini-progress">
                            <div className="bar" style={{ width: `${overallResults.resumeScore}%` }}></div>
                        </div>
                    </div>

                    <div className="score-item">
                        <div className="score-icon test">
                            <ClipboardCheck size={24} />
                        </div>
                        <div className="score-details">
                            <span className="score-value">{overallResults.testScore}/100</span>
                            <span className="score-label">Test Score</span>
                        </div>
                        <div className="mini-progress">
                            <div className="bar" style={{ width: `${overallResults.testScore}%` }}></div>
                        </div>
                    </div>

                    <div className="score-item">
                        <div className="score-icon interview">
                            <MessageSquare size={24} />
                        </div>
                        <div className="score-details">
                            <span className="score-value">{overallResults.interviewScore}/100</span>
                            <span className="score-label">Interview Score</span>
                        </div>
                        <div className="mini-progress">
                            <div className="bar" style={{ width: `${overallResults.interviewScore}%` }}></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Company-wise Results */}
            <div className="results-section">
                <h2>All Company Results</h2>

                <div className="results-list">
                    {companyResults.map((result) => (
                        <div key={result.id} className="result-card">
                            <div className="result-header">
                                <div className="company-info">
                                    <div className="company-logo">{result.company.split(' ').map(w => w[0]).join('')}</div>
                                    <div>
                                        <h3>{result.company}</h3>
                                        <span>{result.role}</span>
                                    </div>
                                </div>
                                {getStatusBadge(result.status)}
                            </div>

                            <div className="result-scores">
                                <div className="score-pill">
                                    <FileText size={14} />
                                    <span>Resume: {result.resumeScore}%</span>
                                </div>
                                <div className="score-pill">
                                    <ClipboardCheck size={14} />
                                    <span>Test: {result.testScore || '-'}%</span>
                                </div>
                                <div className="score-pill">
                                    <MessageSquare size={14} />
                                    <span>Interview: {result.interviewScore || '-'}%</span>
                                </div>
                                <div className="score-pill overall">
                                    <Award size={14} />
                                    <span>Overall: {result.overallScore}%</span>
                                </div>
                            </div>

                            <div className="feedback-section">
                                <Lightbulb size={16} />
                                <p>{result.feedback}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* AI Improvement Tips */}
            <div className="improvement-card">
                <div className="card-header">
                    <h3><Lightbulb size={20} /> AI-Generated Improvement Tips</h3>
                </div>
                <div className="card-body">
                    <div className="tips-list">
                        <div className="tip-item">
                            <span className="tip-number">1</span>
                            <div className="tip-content">
                                <h4>Strengthen System Design Knowledge</h4>
                                <p>Your interview responses showed gaps in system design. Consider studying distributed systems and scalability patterns.</p>
                            </div>
                        </div>
                        <div className="tip-item">
                            <span className="tip-number">2</span>
                            <div className="tip-content">
                                <h4>Add TypeScript to Your Skillset</h4>
                                <p>Many companies are looking for TypeScript experience. This would improve your resume score by an estimated 5-8 points.</p>
                            </div>
                        </div>
                        <div className="tip-item">
                            <span className="tip-number">3</span>
                            <div className="tip-content">
                                <h4>Practice Behavioral Questions</h4>
                                <p>Your technical answers were strong, but behavioral responses could be more structured. Try the STAR method.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
