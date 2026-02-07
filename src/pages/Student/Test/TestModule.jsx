import { useState } from 'react';
import {
    Clock,
    Play,
    CheckCircle2,
    AlertCircle,
    Code2,
    FileQuestion,
    Brain,
    ArrowRight,
    Timer
} from 'lucide-react';
import './TestModule.css';

const scheduledTests = [
    {
        id: 1,
        title: 'TechCorp Technical Assessment',
        company: 'TechCorp Solutions',
        type: 'mcq',
        topics: ['DSA', 'React', 'JavaScript'],
        duration: 90,
        questions: 50,
        date: 'Feb 12, 2026',
        time: '10:00 AM',
        status: 'upcoming'
    },
    {
        id: 2,
        title: 'DataSoft Coding Challenge',
        company: 'DataSoft Inc',
        type: 'coding',
        topics: ['Algorithms', 'Problem Solving'],
        duration: 120,
        questions: 4,
        date: 'Feb 15, 2026',
        time: '2:00 PM',
        status: 'upcoming'
    }
];

const completedTests = [
    {
        id: 3,
        title: 'Python Fundamentals Quiz',
        company: 'CloudNet Systems',
        type: 'mcq',
        score: 85,
        maxScore: 100,
        date: 'Feb 5, 2026',
        status: 'passed'
    },
    {
        id: 4,
        title: 'JavaScript Code Test',
        company: 'TechCorp Solutions',
        type: 'coding',
        score: 72,
        maxScore: 100,
        date: 'Feb 3, 2026',
        status: 'passed'
    }
];

export default function TestModule() {
    const [activeTab, setActiveTab] = useState('upcoming');
    const [showTestInterface, setShowTestInterface] = useState(false);

    const getTypeIcon = (type) => {
        switch (type) {
            case 'mcq': return <FileQuestion size={20} />;
            case 'coding': return <Code2 size={20} />;
            default: return <Brain size={20} />;
        }
    };

    if (showTestInterface) {
        return <MockTestInterface onExit={() => setShowTestInterface(false)} />;
    }

    return (
        <div className="test-module-page">
            <div className="page-header">
                <div>
                    <h1>Online Tests</h1>
                    <p>Take tests for company drives and track your performance</p>
                </div>
            </div>

            <div className="tabs-container">
                <button
                    className={`tab-btn ${activeTab === 'upcoming' ? 'active' : ''}`}
                    onClick={() => setActiveTab('upcoming')}
                >
                    <Clock size={18} />
                    Upcoming Tests
                    <span className="count">{scheduledTests.length}</span>
                </button>
                <button
                    className={`tab-btn ${activeTab === 'completed' ? 'active' : ''}`}
                    onClick={() => setActiveTab('completed')}
                >
                    <CheckCircle2 size={18} />
                    Completed
                    <span className="count">{completedTests.length}</span>
                </button>
            </div>

            {activeTab === 'upcoming' && (
                <div className="tests-list">
                    {scheduledTests.map((test) => (
                        <div key={test.id} className="test-card upcoming">
                            <div className="test-type-badge">
                                {getTypeIcon(test.type)}
                                <span>{test.type === 'mcq' ? 'MCQ Test' : 'Coding Challenge'}</span>
                            </div>

                            <div className="test-header">
                                <h3>{test.title}</h3>
                                <span className="company-name">{test.company}</span>
                            </div>

                            <div className="test-details">
                                <div className="detail-item">
                                    <Clock size={16} />
                                    <span>{test.duration} minutes</span>
                                </div>
                                <div className="detail-item">
                                    <FileQuestion size={16} />
                                    <span>{test.questions} questions</span>
                                </div>
                                <div className="detail-item">
                                    <Timer size={16} />
                                    <span>{test.date} at {test.time}</span>
                                </div>
                            </div>

                            <div className="topics-section">
                                <span className="label">Topics:</span>
                                <div className="topic-tags">
                                    {test.topics.map((topic, i) => (
                                        <span key={i} className="topic-tag">{topic}</span>
                                    ))}
                                </div>
                            </div>

                            <button
                                className="start-test-btn"
                                onClick={() => setShowTestInterface(true)}
                            >
                                <Play size={18} />
                                Start Test
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {activeTab === 'completed' && (
                <div className="tests-list completed">
                    {completedTests.map((test) => (
                        <div key={test.id} className="test-card completed">
                            <div className="test-type-badge">
                                {getTypeIcon(test.type)}
                                <span>{test.type === 'mcq' ? 'MCQ Test' : 'Coding Challenge'}</span>
                            </div>

                            <div className="test-header">
                                <h3>{test.title}</h3>
                                <span className="company-name">{test.company}</span>
                            </div>

                            <div className="score-display">
                                <div className={`score-circle ${test.status}`}>
                                    <span className="score">{test.score}</span>
                                    <span className="max">/{test.maxScore}</span>
                                </div>
                                <div className="score-info">
                                    <span className={`status-badge ${test.status}`}>
                                        {test.status === 'passed' ? (
                                            <><CheckCircle2 size={14} /> Passed</>
                                        ) : (
                                            <><AlertCircle size={14} /> Failed</>
                                        )}
                                    </span>
                                    <span className="date">Completed on {test.date}</span>
                                </div>
                            </div>

                            <button className="view-details-btn">
                                View Details <ArrowRight size={16} />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

function MockTestInterface({ onExit }) {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [timeLeft, setTimeLeft] = useState(5400); // 90 minutes in seconds

    const questions = [
        {
            id: 1,
            text: 'What is the time complexity of binary search?',
            options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
            correct: 1
        },
        {
            id: 2,
            text: 'Which React hook is used for side effects?',
            options: ['useState', 'useEffect', 'useReducer', 'useMemo'],
            correct: 1
        }
    ];

    const formatTime = (seconds) => {
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="test-interface">
            <div className="test-topbar">
                <div className="test-title">
                    <h2>TechCorp Technical Assessment</h2>
                    <span>Question {currentQuestion + 1} of {questions.length}</span>
                </div>
                <div className="timer">
                    <Clock size={20} />
                    <span>{formatTime(timeLeft)}</span>
                </div>
                <button className="exit-btn" onClick={onExit}>Exit Test</button>
            </div>

            <div className="test-content">
                <div className="question-panel">
                    <div className="question-card">
                        <div className="question-number">Question {currentQuestion + 1}</div>
                        <p className="question-text">{questions[currentQuestion].text}</p>

                        <div className="options-list">
                            {questions[currentQuestion].options.map((option, index) => (
                                <button
                                    key={index}
                                    className={`option-btn ${selectedAnswer === index ? 'selected' : ''}`}
                                    onClick={() => setSelectedAnswer(index)}
                                >
                                    <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                                    <span className="option-text">{option}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="question-nav">
                        <button
                            className="nav-btn prev"
                            disabled={currentQuestion === 0}
                            onClick={() => setCurrentQuestion(prev => prev - 1)}
                        >
                            Previous
                        </button>
                        <button
                            className="nav-btn next"
                            onClick={() => {
                                if (currentQuestion < questions.length - 1) {
                                    setCurrentQuestion(prev => prev + 1);
                                    setSelectedAnswer(null);
                                }
                            }}
                        >
                            {currentQuestion === questions.length - 1 ? 'Submit' : 'Next'}
                        </button>
                    </div>
                </div>

                <div className="question-palette">
                    <h4>Question Palette</h4>
                    <div className="palette-grid">
                        {questions.map((_, index) => (
                            <button
                                key={index}
                                className={`palette-btn ${currentQuestion === index ? 'current' : ''}`}
                                onClick={() => setCurrentQuestion(index)}
                            >
                                {index + 1}
                            </button>
                        ))}
                    </div>
                    <div className="palette-legend">
                        <div className="legend-item">
                            <span className="dot answered"></span> Answered
                        </div>
                        <div className="legend-item">
                            <span className="dot current"></span> Current
                        </div>
                        <div className="legend-item">
                            <span className="dot unanswered"></span> Unanswered
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
