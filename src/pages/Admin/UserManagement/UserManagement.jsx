import { useState } from 'react';
import {
    Search,
    Filter,
    UserPlus,
    MoreVertical,
    Mail,
    Phone,
    GraduationCap,
    Edit2,
    Trash2,
    CheckCircle2,
    XCircle,
    Clock
} from 'lucide-react';
import './UserManagement.css';

const users = [
    { id: 1, name: 'Arjun Sharma', email: 'arjun.s@college.edu', phone: '+91 98765 43210', department: 'CSE', year: '4th', status: 'active', role: 'student' },
    { id: 2, name: 'Priya Patel', email: 'priya.p@college.edu', phone: '+91 87654 32109', department: 'IT', year: '4th', status: 'active', role: 'student' },
    { id: 3, name: 'Rahul Kumar', email: 'rahul.k@college.edu', phone: '+91 76543 21098', department: 'CSE', year: '3rd', status: 'active', role: 'student' },
    { id: 4, name: 'Sneha Reddy', email: 'sneha.r@college.edu', phone: '+91 65432 10987', department: 'ECE', year: '4th', status: 'inactive', role: 'student' },
    { id: 5, name: 'Vikram Singh', email: 'vikram.s@college.edu', phone: '+91 54321 09876', department: 'ME', year: '4th', status: 'pending', role: 'student' },
    { id: 6, name: 'Admin User', email: 'admin@college.edu', phone: '+91 99999 88888', department: '-', year: '-', status: 'active', role: 'admin' },
];

export default function UserManagement() {
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('all');
    const [showModal, setShowModal] = useState(false);

    const filteredUsers = users.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = roleFilter === 'all' || user.role === roleFilter;
        return matchesSearch && matchesRole;
    });

    const getStatusBadge = (status) => {
        switch (status) {
            case 'active':
                return <span className="status-badge active"><CheckCircle2 size={12} /> Active</span>;
            case 'inactive':
                return <span className="status-badge inactive"><XCircle size={12} /> Inactive</span>;
            case 'pending':
                return <span className="status-badge pending"><Clock size={12} /> Pending</span>;
            default:
                return null;
        }
    };

    return (
        <div className="user-management-page">
            <div className="page-header">
                <div>
                    <h1>User Management</h1>
                    <p>Manage student and admin accounts</p>
                </div>
                <button className="add-user-btn" onClick={() => setShowModal(true)}>
                    <UserPlus size={18} />
                    Add User
                </button>
            </div>

            <div className="filters-bar">
                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="filter-buttons">
                    <button
                        className={`filter-btn ${roleFilter === 'all' ? 'active' : ''}`}
                        onClick={() => setRoleFilter('all')}
                    >
                        All Users
                    </button>
                    <button
                        className={`filter-btn ${roleFilter === 'student' ? 'active' : ''}`}
                        onClick={() => setRoleFilter('student')}
                    >
                        Students
                    </button>
                    <button
                        className={`filter-btn ${roleFilter === 'admin' ? 'active' : ''}`}
                        onClick={() => setRoleFilter('admin')}
                    >
                        Admins
                    </button>
                </div>
            </div>

            <div className="users-table-container">
                <table className="users-table">
                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Contact</th>
                            <th>Department</th>
                            <th>Year</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredUsers.map((user) => (
                            <tr key={user.id}>
                                <td>
                                    <div className="user-info">
                                        <div className="user-avatar">{user.name.split(' ').map(n => n[0]).join('')}</div>
                                        <div>
                                            <span className="user-name">{user.name}</span>
                                            <span className="user-email">{user.email}</span>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <div className="contact-info">
                                        <span><Phone size={12} /> {user.phone}</span>
                                    </div>
                                </td>
                                <td>{user.department}</td>
                                <td>{user.year}</td>
                                <td>
                                    <span className={`role-badge ${user.role}`}>{user.role}</span>
                                </td>
                                <td>{getStatusBadge(user.status)}</td>
                                <td>
                                    <div className="action-buttons">
                                        <button className="action-btn edit"><Edit2 size={14} /></button>
                                        <button className="action-btn delete"><Trash2 size={14} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Add User Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Add New User</h2>
                            <button className="close-btn" onClick={() => setShowModal(false)}>&times;</button>
                        </div>
                        <div className="modal-body">
                            <div className="form-group">
                                <label>Full Name</label>
                                <input type="text" placeholder="Enter full name" />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Email</label>
                                    <input type="email" placeholder="Enter email" />
                                </div>
                                <div className="form-group">
                                    <label>Phone</label>
                                    <input type="tel" placeholder="Enter phone number" />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Department</label>
                                    <select>
                                        <option value="">Select department</option>
                                        <option value="CSE">CSE</option>
                                        <option value="IT">IT</option>
                                        <option value="ECE">ECE</option>
                                        <option value="ME">ME</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Year</label>
                                    <select>
                                        <option value="">Select year</option>
                                        <option value="1st">1st Year</option>
                                        <option value="2nd">2nd Year</option>
                                        <option value="3rd">3rd Year</option>
                                        <option value="4th">4th Year</option>
                                    </select>
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Role</label>
                                <select>
                                    <option value="student">Student</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                            <button className="submit-btn">Add User</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
