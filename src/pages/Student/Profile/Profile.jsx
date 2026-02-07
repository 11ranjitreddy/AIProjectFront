import { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import {
    User,
    Mail,
    Phone,
    Building2,
    GraduationCap,
    Camera,
    Save,
    Upload,
    FileText,
    Star,
    Edit3
} from 'lucide-react';
import './Profile.css';

export default function Profile() {
    const { user, updateProfile } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        department: user?.department || '',
        year: user?.year || '',
        cgpa: user?.cgpa || ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = () => {
        updateProfile(formData);
        setIsEditing(false);
    };

    return (
        <div className="profile-page">
            <div className="page-header">
                <h1>My Profile</h1>
                <p>Manage your personal information and resume</p>
            </div>

            <div className="profile-content">
                {/* Profile Card */}
                <div className="profile-card main-card">
                    <div className="profile-banner">
                        <div className="avatar-section">
                            <div className="profile-avatar">
                                {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
                                <button className="change-avatar-btn">
                                    <Camera size={16} />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="profile-details">
                        <div className="profile-name-section">
                            <h2>{user?.name}</h2>
                            <span className="role-badge">Student</span>
                        </div>
                        <p className="profile-meta">{user?.department} • {user?.year}</p>

                        <div className="detail-grid">
                            <div className="detail-item">
                                <Mail size={18} />
                                <div>
                                    <span className="detail-label">Email</span>
                                    <span className="detail-value">{user?.email}</span>
                                </div>
                            </div>
                            <div className="detail-item">
                                <Phone size={18} />
                                <div>
                                    <span className="detail-label">Phone</span>
                                    <span className="detail-value">{user?.phone || 'Not added'}</span>
                                </div>
                            </div>
                            <div className="detail-item">
                                <Building2 size={18} />
                                <div>
                                    <span className="detail-label">Department</span>
                                    <span className="detail-value">{user?.department}</span>
                                </div>
                            </div>
                            <div className="detail-item">
                                <GraduationCap size={18} />
                                <div>
                                    <span className="detail-label">CGPA</span>
                                    <span className="detail-value">{user?.cgpa || 'N/A'}</span>
                                </div>
                            </div>
                        </div>

                        <button
                            className="edit-profile-btn"
                            onClick={() => setIsEditing(!isEditing)}
                        >
                            <Edit3 size={18} />
                            {isEditing ? 'Cancel Editing' : 'Edit Profile'}
                        </button>
                    </div>
                </div>

                {/* Edit Form */}
                {isEditing && (
                    <div className="profile-card edit-card animate-slideUp">
                        <div className="card-header">
                            <h3>Edit Profile Information</h3>
                        </div>
                        <div className="card-body">
                            <div className="form-grid">
                                <div className="form-group">
                                    <label className="form-label">Full Name</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Email Address</label>
                                    <input
                                        type="email"
                                        className="form-input"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Phone Number</label>
                                    <input
                                        type="tel"
                                        className="form-input"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Department</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        name="department"
                                        value={formData.department}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Year</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        name="year"
                                        value={formData.year}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">CGPA</label>
                                    <input
                                        type="number"
                                        className="form-input"
                                        name="cgpa"
                                        step="0.01"
                                        value={formData.cgpa}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            <button className="save-btn" onClick={handleSave}>
                                <Save size={18} />
                                Save Changes
                            </button>
                        </div>
                    </div>
                )}

                {/* Resume Section */}
                <div className="profile-card resume-card">
                    <div className="card-header">
                        <h3><FileText size={20} /> Resume</h3>
                    </div>
                    <div className="card-body">
                        <div className="resume-status">
                            <div className="resume-info">
                                <div className="resume-icon">
                                    <FileText size={32} />
                                </div>
                                <div>
                                    <span className="resume-name">John_Anderson_Resume.pdf</span>
                                    <span className="resume-meta">Uploaded on Feb 1, 2026 • 245 KB</span>
                                </div>
                            </div>
                            <div className="resume-score">
                                <div className="score-circle">
                                    <span className="score-value">78</span>
                                </div>
                                <span className="score-label">AI Score</span>
                            </div>
                        </div>

                        <div className="upload-section">
                            <div className="upload-box">
                                <Upload size={24} />
                                <span>Drop your resume here or click to upload</span>
                                <span className="upload-hint">PDF format, max 5MB</span>
                                <input type="file" accept=".pdf" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Skills Section */}
                <div className="profile-card skills-section-card">
                    <div className="card-header">
                        <h3><Star size={20} /> Skills</h3>
                        <span className="ai-extracted">AI Extracted from Resume</span>
                    </div>
                    <div className="card-body">
                        <div className="skills-tags">
                            {user?.skills?.map((skill, index) => (
                                <span key={index} className="skill-tag">{skill}</span>
                            )) || ['JavaScript', 'React', 'Python', 'SQL', 'Data Structures'].map((skill, index) => (
                                <span key={index} className="skill-tag">{skill}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
