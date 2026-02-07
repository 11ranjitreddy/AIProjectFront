import { useState } from 'react';
import {
    Settings,
    Plus,
    FileQuestion,
    Code2,
    MessageSquare,
    Clock,
    Edit2,
    Trash2,
    Copy,
    ChevronRight
} from 'lucide-react';
import './TestConfig.css';

const testConfigs = [
    {
        id: 1,
        name: 'Frontend Technical Assessment',
        type: 'mcq',
        questions: 50,
        duration: 90,
        topics: ['React', 'JavaScript', 'CSS', 'HTML'],
        usedBy: 3,
        lastModified: '2 days ago'
    },
    {
        id: 2,
        name: 'DSA Coding Challenge',
        type: 'coding',
        questions: 4,
        duration: 120,
        topics: ['Arrays', 'Strings', 'DP', 'Trees'],
        usedBy: 5,
        lastModified: '1 week ago'
    },
    {
        id: 3,
        name: 'Technical + HR Interview',
        type: 'interview',
        questions: 10,
        duration: 45,
        topics: ['Technical', 'Behavioral', 'Problem Solving'],
        usedBy: 2,
        lastModified: '3 days ago'
    },
    {
        id: 4,
        name: 'Python Fundamentals Quiz',
        type: 'mcq',
        questions: 30,
        duration: 45,
        topics: ['Python', 'OOP', 'Data Structures'],
        usedBy: 4,
        lastModified: '5 days ago'
    }
];

export default function TestConfig() {
    const [activeTab, setActiveTab] = useState('all');

    const getTypeIcon = (type) => {
        switch (type) {
            case 'mcq': return <FileQuestion size={20} />;
            case 'coding': return <Code2 size={20} />;
            case 'interview': return <MessageSquare size={20} />;
            default: return <Settings size={20} />;
        }
    };

    const filteredConfigs = testConfigs.filter(config =>
        activeTab === 'all' || config.type === activeTab
    );

    return (
        <div className="test-config-page">
            <div className="page-header">
                <div>
                    <h1>Test Configuration</h1>
                    <p>Create and manage test templates and interview settings</p>
                </div>
                <button className="create-test-btn">
                    <Plus size={18} />
                    Create New Test
                </button>
            </div>

            {/* Quick Stats */}
            <div className="config-stats">
                <div className="config-stat-card">
                    <FileQuestion size={24} />
                    <div>
                        <span className="value">{testConfigs.filter(t => t.type === 'mcq').length}</span>
                        <span className="label">MCQ Tests</span>
                    </div>
                </div>
                <div className="config-stat-card">
                    <Code2 size={24} />
                    <div>
                        <span className="value">{testConfigs.filter(t => t.type === 'coding').length}</span>
                        <span className="label">Coding Challenges</span>
                    </div>
                </div>
                <div className="config-stat-card">
                    <MessageSquare size={24} />
                    <div>
                        <span className="value">{testConfigs.filter(t => t.type === 'interview').length}</span>
                        <span className="label">Interview Templates</span>
                    </div>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="filter-tabs">
                <button
                    className={`tab ${activeTab === 'all' ? 'active' : ''}`}
                    onClick={() => setActiveTab('all')}
                >
                    All Templates
                </button>
                <button
                    className={`tab ${activeTab === 'mcq' ? 'active' : ''}`}
                    onClick={() => setActiveTab('mcq')}
                >
                    MCQ Tests
                </button>
                <button
                    className={`tab ${activeTab === 'coding' ? 'active' : ''}`}
                    onClick={() => setActiveTab('coding')}
                >
                    Coding
                </button>
                <button
                    className={`tab ${activeTab === 'interview' ? 'active' : ''}`}
                    onClick={() => setActiveTab('interview')}
                >
                    Interview
                </button>
            </div>

            {/* Config List */}
            <div className="config-list">
                {filteredConfigs.map((config) => (
                    <div key={config.id} className="config-card">
                        <div className="config-icon">{getTypeIcon(config.type)}</div>

                        <div className="config-content">
                            <div className="config-header">
                                <h3>{config.name}</h3>
                                <span className={`type-badge ${config.type}`}>{config.type}</span>
                            </div>

                            <div className="config-meta">
                                <span><FileQuestion size={14} /> {config.questions} questions</span>
                                <span><Clock size={14} /> {config.duration} mins</span>
                                <span>Used by {config.usedBy} drives</span>
                            </div>

                            <div className="config-topics">
                                {config.topics.map((topic, i) => (
                                    <span key={i} className="topic-tag">{topic}</span>
                                ))}
                            </div>
                        </div>

                        <div className="config-actions">
                            <button className="action-btn"><Edit2 size={16} /></button>
                            <button className="action-btn"><Copy size={16} /></button>
                            <button className="action-btn delete"><Trash2 size={16} /></button>
                            <button className="view-btn">
                                View <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
