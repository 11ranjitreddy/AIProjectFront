import { useState } from 'react';
import {
    Camera,
    Calendar,
    CheckCircle2,
    XCircle,
    Clock,
    Upload,
    TrendingUp,
    AlertCircle
} from 'lucide-react';
import './Attendance.css';

const attendanceData = [
    { date: 'Feb 7, 2026', status: 'present', time: '09:15 AM', verified: true },
    { date: 'Feb 6, 2026', status: 'present', time: '09:05 AM', verified: true },
    { date: 'Feb 5, 2026', status: 'present', time: '09:22 AM', verified: true },
    { date: 'Feb 4, 2026', status: 'absent', time: '-', verified: false },
    { date: 'Feb 3, 2026', status: 'present', time: '09:10 AM', verified: true },
    { date: 'Feb 2, 2026', status: 'present', time: '09:08 AM', verified: true },
    { date: 'Feb 1, 2026', status: 'late', time: '10:30 AM', verified: true },
];

const activityLogs = [
    { id: 1, action: 'Attended TechCorp Info Session', time: '2 hours ago' },
    { id: 2, action: 'Completed Python Quiz', time: '1 day ago' },
    { id: 3, action: 'Submitted Resume Update', time: '2 days ago' },
    { id: 4, action: 'Applied to DataSoft Drive', time: '3 days ago' },
];

export default function Attendance() {
    const [showCamera, setShowCamera] = useState(false);

    const presentDays = attendanceData.filter(d => d.status === 'present').length;
    const totalDays = attendanceData.length;
    const attendancePercentage = Math.round((presentDays / totalDays) * 100);

    return (
        <div className="attendance-page">
            <div className="page-header">
                <div>
                    <h1>Attendance & Activity</h1>
                    <p>Track your attendance and activity logs</p>
                </div>
            </div>

            <div className="attendance-content">
                {/* Summary Cards */}
                <div className="summary-grid">
                    <div className="summary-card">
                        <div className="summary-icon percentage">
                            <TrendingUp size={24} />
                        </div>
                        <div className="summary-info">
                            <span className="summary-value">{attendancePercentage}%</span>
                            <span className="summary-label">Attendance Rate</span>
                        </div>
                        <div className="progress-ring">
                            <svg viewBox="0 0 36 36">
                                <path
                                    className="bg"
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                />
                                <path
                                    className="progress"
                                    strokeDasharray={`${attendancePercentage}, 100`}
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                />
                            </svg>
                        </div>
                    </div>

                    <div className="summary-card">
                        <div className="summary-icon present">
                            <CheckCircle2 size={24} />
                        </div>
                        <div className="summary-info">
                            <span className="summary-value">{presentDays}</span>
                            <span className="summary-label">Days Present</span>
                        </div>
                    </div>

                    <div className="summary-card">
                        <div className="summary-icon absent">
                            <XCircle size={24} />
                        </div>
                        <div className="summary-info">
                            <span className="summary-value">{totalDays - presentDays}</span>
                            <span className="summary-label">Days Absent</span>
                        </div>
                    </div>
                </div>

                {/* Mark Attendance Section */}
                <div className="mark-attendance-card">
                    <div className="card-header">
                        <h3><Camera size={20} /> Mark Today's Attendance</h3>
                    </div>
                    <div className="card-body">
                        {showCamera ? (
                            <div className="camera-view">
                                <div className="camera-placeholder">
                                    <Camera size={48} />
                                    <p>Camera feed would appear here</p>
                                    <span>Position your face within the frame</span>
                                </div>
                                <div className="camera-actions">
                                    <button className="capture-btn">
                                        <Camera size={20} />
                                        Capture Photo
                                    </button>
                                    <button className="cancel-btn" onClick={() => setShowCamera(false)}>
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="attendance-upload">
                                <div className="upload-area">
                                    <Upload size={32} />
                                    <h4>Upload Live Photo</h4>
                                    <p>Take a selfie or upload an image for attendance verification</p>
                                    <button className="start-camera-btn" onClick={() => setShowCamera(true)}>
                                        <Camera size={18} />
                                        Open Camera
                                    </button>
                                </div>
                                <div className="verification-note">
                                    <AlertCircle size={16} />
                                    <span>Face verification ensures accurate attendance tracking</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="bottom-grid">
                    {/* Attendance History */}
                    <div className="history-card">
                        <div className="card-header">
                            <h3><Calendar size={20} /> Attendance History</h3>
                        </div>
                        <div className="card-body">
                            <div className="history-list">
                                {attendanceData.map((record, index) => (
                                    <div key={index} className={`history-item ${record.status}`}>
                                        <div className="date-info">
                                            <span className="date">{record.date}</span>
                                            <span className="time">{record.time}</span>
                                        </div>
                                        <div className={`status-indicator ${record.status}`}>
                                            {record.status === 'present' && <><CheckCircle2 size={14} /> Present</>}
                                            {record.status === 'absent' && <><XCircle size={14} /> Absent</>}
                                            {record.status === 'late' && <><Clock size={14} /> Late</>}
                                        </div>
                                        {record.verified && (
                                            <span className="verified-badge">
                                                <CheckCircle2 size={12} /> Verified
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Activity Logs */}
                    <div className="activity-card">
                        <div className="card-header">
                            <h3><Clock size={20} /> Recent Activity</h3>
                        </div>
                        <div className="card-body">
                            <div className="activity-logs">
                                {activityLogs.map((log) => (
                                    <div key={log.id} className="activity-log-item">
                                        <div className="activity-dot"></div>
                                        <div className="activity-info">
                                            <span className="activity-action">{log.action}</span>
                                            <span className="activity-time">{log.time}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
