import {
    Camera,
    CheckCircle2,
    XCircle,
    AlertTriangle,
    Clock,
    TrendingUp,
    Eye,
    Search
} from 'lucide-react';
import './AttendanceMonitoring.css';

const attendanceRecords = [
    { id: 1, name: 'Arjun Sharma', department: 'CSE', date: 'Feb 7, 2026', time: '09:15 AM', verified: true, status: 'present' },
    { id: 2, name: 'Priya Patel', department: 'IT', date: 'Feb 7, 2026', time: '09:05 AM', verified: true, status: 'present' },
    { id: 3, name: 'Rahul Kumar', department: 'CSE', date: 'Feb 7, 2026', time: '10:45 AM', verified: true, status: 'late' },
    { id: 4, name: 'Sneha Reddy', department: 'ECE', date: 'Feb 7, 2026', time: '-', verified: false, status: 'absent' },
    { id: 5, name: 'Vikram Singh', department: 'ME', date: 'Feb 7, 2026', time: '09:08 AM', verified: false, status: 'unverified' },
    { id: 6, name: 'Anita Desai', department: 'CSE', date: 'Feb 7, 2026', time: '09:22 AM', verified: true, status: 'present' },
];

export default function AttendanceMonitoring() {
    const stats = {
        present: attendanceRecords.filter(r => r.status === 'present').length,
        late: attendanceRecords.filter(r => r.status === 'late').length,
        absent: attendanceRecords.filter(r => r.status === 'absent').length,
        unverified: attendanceRecords.filter(r => r.status === 'unverified').length
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'present':
                return <span className="status-badge present"><CheckCircle2 size={12} /> Present</span>;
            case 'late':
                return <span className="status-badge late"><Clock size={12} /> Late</span>;
            case 'absent':
                return <span className="status-badge absent"><XCircle size={12} /> Absent</span>;
            case 'unverified':
                return <span className="status-badge unverified"><AlertTriangle size={12} /> Unverified</span>;
            default:
                return null;
        }
    };

    return (
        <div className="attendance-monitoring-page">
            <div className="page-header">
                <div>
                    <h1>Attendance Monitoring</h1>
                    <p>Track student attendance with face verification</p>
                </div>
                <div className="header-date">
                    <Clock size={18} />
                    <span>Feb 7, 2026</span>
                </div>
            </div>

            {/* Stats */}
            <div className="attendance-stats">
                <div className="stat-card present">
                    <div className="stat-icon"><CheckCircle2 size={24} /></div>
                    <div>
                        <span className="value">{stats.present}</span>
                        <span className="label">Present</span>
                    </div>
                    <span className="percentage">{Math.round((stats.present / attendanceRecords.length) * 100)}%</span>
                </div>
                <div className="stat-card late">
                    <div className="stat-icon"><Clock size={24} /></div>
                    <div>
                        <span className="value">{stats.late}</span>
                        <span className="label">Late</span>
                    </div>
                </div>
                <div className="stat-card absent">
                    <div className="stat-icon"><XCircle size={24} /></div>
                    <div>
                        <span className="value">{stats.absent}</span>
                        <span className="label">Absent</span>
                    </div>
                </div>
                <div className="stat-card unverified">
                    <div className="stat-icon"><AlertTriangle size={24} /></div>
                    <div>
                        <span className="value">{stats.unverified}</span>
                        <span className="label">Unverified</span>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="table-container">
                <div className="table-header">
                    <h3><Camera size={20} /> Attendance Records</h3>
                    <div className="search-box">
                        <Search size={16} />
                        <input type="text" placeholder="Search students..." />
                    </div>
                </div>

                <table className="attendance-table">
                    <thead>
                        <tr>
                            <th>Student</th>
                            <th>Department</th>
                            <th>Date</th>
                            <th>Check-in Time</th>
                            <th>Verification</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {attendanceRecords.map((record) => (
                            <tr key={record.id}>
                                <td>
                                    <div className="student-cell">
                                        <div className="avatar">{record.name.split(' ').map(n => n[0]).join('')}</div>
                                        <span>{record.name}</span>
                                    </div>
                                </td>
                                <td>{record.department}</td>
                                <td>{record.date}</td>
                                <td>{record.time}</td>
                                <td>
                                    {record.verified ? (
                                        <span className="verified"><CheckCircle2 size={14} /> Verified</span>
                                    ) : (
                                        <span className="not-verified"><AlertTriangle size={14} /> Not Verified</span>
                                    )}
                                </td>
                                <td>{getStatusBadge(record.status)}</td>
                                <td>
                                    <button className="view-btn"><Eye size={14} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
