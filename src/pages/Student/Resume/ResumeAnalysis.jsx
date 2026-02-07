import {
    FileText,
    CheckCircle2,
    AlertTriangle,
    TrendingUp,
    Lightbulb,
    Upload,
    Sparkles,
    ArrowRight
} from 'lucide-react';
import './ResumeAnalysis.css';

export default function ResumeAnalysis() {
    const skills = {
        strong: ['JavaScript', 'React', 'Python', 'SQL', 'Git'],
        moderate: ['Node.js', 'REST APIs', 'CSS'],
        toImprove: ['TypeScript', 'System Design', 'AWS', 'Docker']
    };

    const suggestions = [
        { id: 1, text: 'Add more specific project details with quantifiable achievements', priority: 'high' },
        { id: 2, text: 'Include TypeScript experience - high demand skill', priority: 'high' },
        { id: 3, text: 'Add cloud platform experience (AWS/GCP/Azure)', priority: 'medium' },
        { id: 4, text: 'Include system design or architecture experience', priority: 'medium' },
        { id: 5, text: 'Add leadership or team collaboration examples', priority: 'low' }
    ];

    return (
        <div className="resume-analysis-page">
            <div className="page-header">
                <div>
                    <h1>Resume Analysis</h1>
                    <p>AI-powered analysis of your resume with improvement suggestions</p>
                </div>
                <button className="upload-new-btn">
                    <Upload size={18} />
                    Upload New Resume
                </button>
            </div>

            <div className="analysis-content">
                {/* Score Overview */}
                <div className="score-overview-card">
                    <div className="score-display">
                        <div className="score-ring">
                            <svg viewBox="0 0 100 100">
                                <circle className="bg" cx="50" cy="50" r="45" />
                                <circle
                                    className="progress"
                                    cx="50" cy="50" r="45"
                                    style={{
                                        strokeDasharray: '283',
                                        strokeDashoffset: `${283 - (283 * 78 / 100)}`
                                    }}
                                />
                            </svg>
                            <div className="score-center">
                                <span className="score-value">78</span>
                                <span className="score-max">/100</span>
                            </div>
                        </div>
                        <div className="score-info">
                            <h2>Resume Score</h2>
                            <p>Your resume is <strong>above average</strong> compared to other candidates in your field.</p>
                            <div className="score-badges">
                                <span className="badge-success">
                                    <CheckCircle2 size={14} /> Eligible for 5 drives
                                </span>
                                <span className="badge-warning">
                                    <AlertTriangle size={14} /> 3 drives need improvement
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="score-breakdown">
                        <h4>Score Breakdown</h4>
                        <div className="breakdown-items">
                            <div className="breakdown-item">
                                <span className="breakdown-label">Content Quality</span>
                                <div className="breakdown-bar">
                                    <div className="bar-fill" style={{ width: '85%' }}></div>
                                </div>
                                <span className="breakdown-value">85%</span>
                            </div>
                            <div className="breakdown-item">
                                <span className="breakdown-label">Skills Match</span>
                                <div className="breakdown-bar">
                                    <div className="bar-fill" style={{ width: '72%' }}></div>
                                </div>
                                <span className="breakdown-value">72%</span>
                            </div>
                            <div className="breakdown-item">
                                <span className="breakdown-label">Experience</span>
                                <div className="breakdown-bar">
                                    <div className="bar-fill" style={{ width: '78%' }}></div>
                                </div>
                                <span className="breakdown-value">78%</span>
                            </div>
                            <div className="breakdown-item">
                                <span className="breakdown-label">Format & Style</span>
                                <div className="breakdown-bar">
                                    <div className="bar-fill" style={{ width: '80%' }}></div>
                                </div>
                                <span className="breakdown-value">80%</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Skills Analysis */}
                <div className="skills-analysis-card">
                    <div className="card-header">
                        <h3><Sparkles size={20} /> Skills Analysis</h3>
                        <span className="ai-badge">AI Extracted</span>
                    </div>
                    <div className="card-body">
                        <div className="skill-category">
                            <h4 className="category-title strong">
                                <CheckCircle2 size={16} /> Strong Skills
                            </h4>
                            <div className="skill-tags">
                                {skills.strong.map((skill, i) => (
                                    <span key={i} className="skill-tag strong">{skill}</span>
                                ))}
                            </div>
                        </div>
                        <div className="skill-category">
                            <h4 className="category-title moderate">
                                <TrendingUp size={16} /> Moderate Skills
                            </h4>
                            <div className="skill-tags">
                                {skills.moderate.map((skill, i) => (
                                    <span key={i} className="skill-tag moderate">{skill}</span>
                                ))}
                            </div>
                        </div>
                        <div className="skill-category">
                            <h4 className="category-title improve">
                                <AlertTriangle size={16} /> Skills to Acquire
                            </h4>
                            <div className="skill-tags">
                                {skills.toImprove.map((skill, i) => (
                                    <span key={i} className="skill-tag improve">{skill}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Improvement Suggestions */}
                <div className="suggestions-card">
                    <div className="card-header">
                        <h3><Lightbulb size={20} /> Improvement Suggestions</h3>
                    </div>
                    <div className="card-body">
                        <div className="suggestions-list">
                            {suggestions.map((suggestion) => (
                                <div key={suggestion.id} className={`suggestion-item ${suggestion.priority}`}>
                                    <span className="suggestion-number">{suggestion.id}</span>
                                    <div className="suggestion-content">
                                        <p>{suggestion.text}</p>
                                        <span className={`priority-tag ${suggestion.priority}`}>
                                            {suggestion.priority === 'high' ? 'High Priority' :
                                                suggestion.priority === 'medium' ? 'Medium Priority' : 'Low Priority'}
                                        </span>
                                    </div>
                                    <button className="learn-more-btn">
                                        Learn More <ArrowRight size={14} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
