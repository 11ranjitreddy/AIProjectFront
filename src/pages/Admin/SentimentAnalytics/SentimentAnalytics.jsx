import {
    MessageSquare,
    ThumbsUp,
    ThumbsDown,
    Minus,
    TrendingUp,
    Brain
} from 'lucide-react';
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from 'recharts';
import './SentimentAnalytics.css';

const sentimentData = [
    { name: 'Positive', value: 62, color: '#22c55e' },
    { name: 'Neutral', value: 25, color: '#f59e0b' },
    { name: 'Negative', value: 13, color: '#ef4444' },
];

const topicsData = [
    { topic: 'Interview Process', positive: 75, negative: 25 },
    { topic: 'Test Difficulty', positive: 45, negative: 55 },
    { topic: 'Communication', positive: 82, negative: 18 },
    { topic: 'Time Management', positive: 60, negative: 40 },
    { topic: 'Platform UX', positive: 88, negative: 12 },
];

const recentFeedback = [
    { id: 1, student: 'Arjun S.', feedback: 'The AI interview was very intuitive and felt natural. Great experience overall!', sentiment: 'positive', date: '2 hours ago' },
    { id: 2, student: 'Priya P.', feedback: 'The test duration was too short for the number of questions. Needs improvement.', sentiment: 'negative', date: '5 hours ago' },
    { id: 3, student: 'Rahul K.', feedback: 'Decent platform. Could use some UI improvements but works fine.', sentiment: 'neutral', date: '1 day ago' },
    { id: 4, student: 'Sneha R.', feedback: 'Love the resume analysis feature! It really helped me improve my profile.', sentiment: 'positive', date: '1 day ago' },
    { id: 5, student: 'Vikram S.', feedback: 'Interview scheduling could be more flexible. Otherwise good experience.', sentiment: 'neutral', date: '2 days ago' },
];

export default function SentimentAnalytics() {
    const getSentimentIcon = (sentiment) => {
        switch (sentiment) {
            case 'positive': return <ThumbsUp size={16} />;
            case 'negative': return <ThumbsDown size={16} />;
            default: return <Minus size={16} />;
        }
    };

    return (
        <div className="sentiment-analytics-page">
            <div className="page-header">
                <div>
                    <h1>Sentiment Analytics</h1>
                    <p>AI-powered analysis of student feedback and sentiment</p>
                </div>
            </div>

            {/* Sentiment Overview */}
            <div className="sentiment-overview">
                <div className="overview-card">
                    <div className="card-header">
                        <h3><Brain size={20} /> Overall Sentiment</h3>
                        <span className="ai-badge">AI Analyzed</span>
                    </div>
                    <div className="card-body">
                        <div className="chart-container">
                            <ResponsiveContainer width="100%" height={200}>
                                <PieChart>
                                    <Pie
                                        data={sentimentData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={50}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {sentimentData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="legend">
                                {sentimentData.map((item, index) => (
                                    <div key={index} className="legend-item">
                                        <span className="dot" style={{ background: item.color }}></span>
                                        <span className="name">{item.name}</span>
                                        <span className="value">{item.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="stats-column">
                    <div className="mini-stat positive">
                        <ThumbsUp size={24} />
                        <div>
                            <span className="value">248</span>
                            <span className="label">Positive Feedback</span>
                        </div>
                    </div>
                    <div className="mini-stat neutral">
                        <Minus size={24} />
                        <div>
                            <span className="value">100</span>
                            <span className="label">Neutral Feedback</span>
                        </div>
                    </div>
                    <div className="mini-stat negative">
                        <ThumbsDown size={24} />
                        <div>
                            <span className="value">52</span>
                            <span className="label">Negative Feedback</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Topics Analysis */}
            <div className="topics-card">
                <div className="card-header">
                    <h3><TrendingUp size={20} /> Sentiment by Topic</h3>
                </div>
                <div className="card-body">
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={topicsData} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                            <XAxis type="number" stroke="#94a3b8" domain={[0, 100]} />
                            <YAxis dataKey="topic" type="category" stroke="#94a3b8" width={120} />
                            <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }} />
                            <Bar dataKey="positive" fill="#22c55e" name="Positive" stackId="a" />
                            <Bar dataKey="negative" fill="#ef4444" name="Negative" stackId="a" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Recent Feedback */}
            <div className="feedback-card">
                <div className="card-header">
                    <h3><MessageSquare size={20} /> Recent Feedback</h3>
                </div>
                <div className="card-body">
                    <div className="feedback-list">
                        {recentFeedback.map((item) => (
                            <div key={item.id} className={`feedback-item ${item.sentiment}`}>
                                <div className="feedback-header">
                                    <span className="student-name">{item.student}</span>
                                    <span className={`sentiment-badge ${item.sentiment}`}>
                                        {getSentimentIcon(item.sentiment)}
                                        {item.sentiment}
                                    </span>
                                </div>
                                <p className="feedback-text">{item.feedback}</p>
                                <span className="feedback-date">{item.date}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
