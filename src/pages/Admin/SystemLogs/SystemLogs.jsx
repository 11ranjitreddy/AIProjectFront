import { useState } from 'react';
import {
    Activity,
    AlertCircle,
    CheckCircle2,
    Info,
    Filter,
    Download,
    RefreshCw,
    Clock
} from 'lucide-react';
import './SystemLogs.css';

const logs = [
    { id: 1, type: 'info', message: 'User admin@college.edu logged in', source: 'Auth', timestamp: '10:45:23 AM' },
    { id: 2, type: 'success', message: 'Resume batch processing completed - 45 resumes analyzed', source: 'AI Engine', timestamp: '10:42:15 AM' },
    { id: 3, type: 'warning', message: 'High server load detected - 78% CPU usage', source: 'System', timestamp: '10:38:52 AM' },
    { id: 4, type: 'info', message: 'New drive created: TechCorp Frontend Developer', source: 'Drive Manager', timestamp: '10:35:10 AM' },
    { id: 5, type: 'error', message: 'Failed to send email notification to user@example.com', source: 'Email Service', timestamp: '10:32:45 AM' },
    { id: 6, type: 'success', message: 'Database backup completed successfully', source: 'Database', timestamp: '10:30:00 AM' },
    { id: 7, type: 'info', message: 'Test configuration updated: DSA Coding Challenge', source: 'Test Config', timestamp: '10:25:33 AM' },
    { id: 8, type: 'success', message: 'AI Interview session completed for candidate #1284', source: 'AI Engine', timestamp: '10:22:18 AM' },
    { id: 9, type: 'warning', message: 'Rate limit approaching for external API calls', source: 'API Gateway', timestamp: '10:18:45 AM' },
    { id: 10, type: 'info', message: 'Scheduled maintenance window starts in 2 hours', source: 'System', timestamp: '10:15:00 AM' },
];

const systemStats = {
    uptime: '99.9%',
    requests: '12.4K',
    errors: '0.02%',
    avgResponse: '145ms'
};

export default function SystemLogs() {
    const [filter, setFilter] = useState('all');

    const filteredLogs = logs.filter(log =>
        filter === 'all' || log.type === filter
    );

    const getLogIcon = (type) => {
        switch (type) {
            case 'success': return <CheckCircle2 size={16} />;
            case 'warning': return <AlertCircle size={16} />;
            case 'error': return <AlertCircle size={16} />;
            default: return <Info size={16} />;
        }
    };

    return (
        <div className="system-logs-page">
            <div className="page-header">
                <div>
                    <h1>System Logs</h1>
                    <p>Monitor system activity and performance</p>
                </div>
                <div className="header-actions">
                    <button className="refresh-btn"><RefreshCw size={16} /> Refresh</button>
                    <button className="export-btn"><Download size={16} /> Export</button>
                </div>
            </div>

            {/* System Stats */}
            <div className="system-stats">
                <div className="stat-card">
                    <span className="label">Uptime</span>
                    <span className="value green">{systemStats.uptime}</span>
                </div>
                <div className="stat-card">
                    <span className="label">Requests Today</span>
                    <span className="value">{systemStats.requests}</span>
                </div>
                <div className="stat-card">
                    <span className="label">Error Rate</span>
                    <span className="value green">{systemStats.errors}</span>
                </div>
                <div className="stat-card">
                    <span className="label">Avg Response</span>
                    <span className="value">{systemStats.avgResponse}</span>
                </div>
            </div>

            {/* Logs Container */}
            <div className="logs-container">
                <div className="logs-header">
                    <h3><Activity size={20} /> Activity Logs</h3>
                    <div className="filter-buttons">
                        <button
                            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                            onClick={() => setFilter('all')}
                        >
                            All
                        </button>
                        <button
                            className={`filter-btn ${filter === 'info' ? 'active' : ''}`}
                            onClick={() => setFilter('info')}
                        >
                            Info
                        </button>
                        <button
                            className={`filter-btn ${filter === 'success' ? 'active' : ''}`}
                            onClick={() => setFilter('success')}
                        >
                            Success
                        </button>
                        <button
                            className={`filter-btn ${filter === 'warning' ? 'active' : ''}`}
                            onClick={() => setFilter('warning')}
                        >
                            Warning
                        </button>
                        <button
                            className={`filter-btn ${filter === 'error' ? 'active' : ''}`}
                            onClick={() => setFilter('error')}
                        >
                            Error
                        </button>
                    </div>
                </div>

                <div className="logs-list">
                    {filteredLogs.map((log) => (
                        <div key={log.id} className={`log-item ${log.type}`}>
                            <div className="log-icon">{getLogIcon(log.type)}</div>
                            <div className="log-content">
                                <span className="log-message">{log.message}</span>
                                <span className="log-source">{log.source}</span>
                            </div>
                            <span className="log-time">
                                <Clock size={12} /> {log.timestamp}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
