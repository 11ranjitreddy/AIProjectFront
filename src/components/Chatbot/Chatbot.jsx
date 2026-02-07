import { useState } from 'react';
import { MessageCircle, X, Send, Bot, User, Minimize2 } from 'lucide-react';
import './Chatbot.css';

const studentResponses = {
    'eligibility': 'Based on your resume score of 78% and current skill set, you are eligible for 5 out of 8 active company drives. Companies like TechCorp, DataSoft, and CloudNet match your profile!',
    'skills': 'Your resume shows strong skills in JavaScript, React, and Python. To improve eligibility, consider adding: TypeScript, AWS, and System Design. These are in high demand!',
    'results': 'Here are your latest results:\n• Resume Score: 78/100\n• Technical Test: 85/100\n• AI Interview: 72/100\n• Overall Status: Shortlisted for TechCorp',
    'drive': 'There are 8 active company drives. TechCorp is hiring for Frontend Developer (Apply by Feb 15). DataSoft needs Full Stack Engineers (Apply by Feb 20).',
    'test': 'Your next scheduled test is the TechCorp Technical Assessment on Feb 12 at 10:00 AM. Topics: DSA, React, JavaScript. Duration: 90 minutes.',
    'default': "I'm here to help! You can ask me about:\n• Your eligibility status\n• Skills to improve\n• Test results\n• Upcoming company drives\n• Scheduled tests"
};

const adminResponses = {
    'candidates': 'Top 10 candidates based on overall score:\n1. John Anderson - 92%\n2. Sarah Miller - 89%\n3. David Chen - 87%\n... View full list in Decision Panel.',
    'drive': 'Current active drives:\n• TechCorp (45 applicants, 12 shortlisted)\n• DataSoft (32 applicants, 8 shortlisted)\n• CloudNet (28 applicants, pending screening)',
    'attendance': 'This week\'s attendance: 94% average. 3 students flagged for identity mismatch. Review in Attendance Monitor.',
    'success': 'Drive success rates this month:\n• TechCorp: 26% selection rate\n• DataSoft: 18% selection rate\n• Low rate alert: ABC Corp at 5%',
    'sentiment': 'Recent feedback sentiment: 72% positive, 18% neutral, 10% negative. Main concerns: Test difficulty, Interview scheduling.',
    'default': "I'm your admin assistant! Ask me about:\n• Top candidates\n• Active drive statistics\n• Attendance issues\n• Success rates\n• Sentiment analysis"
};

export default function Chatbot({ isOpen, onToggle, role }) {
    const [messages, setMessages] = useState([
        {
            id: 1,
            type: 'bot',
            text: role === 'admin'
                ? "Hello Admin! I'm your AI assistant. How can I help you today?"
                : "Hi! I'm your AI assistant. Ask me about your eligibility, results, or upcoming opportunities!"
        }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const getResponse = (message) => {
        const lowerMessage = message.toLowerCase();
        const responses = role === 'admin' ? adminResponses : studentResponses;

        if (lowerMessage.includes('eligib') || lowerMessage.includes('qualify')) {
            return responses.eligibility || responses.default;
        }
        if (lowerMessage.includes('skill') || lowerMessage.includes('improve')) {
            return responses.skills || responses.default;
        }
        if (lowerMessage.includes('result') || lowerMessage.includes('score')) {
            return responses.results || responses.default;
        }
        if (lowerMessage.includes('drive') || lowerMessage.includes('company') || lowerMessage.includes('opportunit')) {
            return responses.drive || responses.default;
        }
        if (lowerMessage.includes('test') || lowerMessage.includes('exam')) {
            return responses.test || responses.default;
        }
        if (lowerMessage.includes('candidate') || lowerMessage.includes('top')) {
            return responses.candidates || responses.default;
        }
        if (lowerMessage.includes('attendance') || lowerMessage.includes('identity')) {
            return responses.attendance || responses.default;
        }
        if (lowerMessage.includes('success') || lowerMessage.includes('rate')) {
            return responses.success || responses.default;
        }
        if (lowerMessage.includes('sentiment') || lowerMessage.includes('feedback')) {
            return responses.sentiment || responses.default;
        }

        return responses.default;
    };

    const handleSend = () => {
        if (!input.trim()) return;

        const userMessage = {
            id: messages.length + 1,
            type: 'user',
            text: input.trim()
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        // Simulate AI response delay
        setTimeout(() => {
            const botMessage = {
                id: messages.length + 2,
                type: 'bot',
                text: getResponse(input)
            };
            setMessages(prev => [...prev, botMessage]);
            setIsTyping(false);
        }, 1000);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <>
            {/* Floating Button */}
            <button
                className={`chatbot-trigger ${role} ${isOpen ? 'hidden' : ''}`}
                onClick={onToggle}
            >
                <MessageCircle size={24} />
                <span className="trigger-pulse"></span>
            </button>

            {/* Chat Window */}
            <div className={`chatbot-window ${role} ${isOpen ? 'open' : ''}`}>
                <div className="chatbot-header">
                    <div className="header-info">
                        <div className="bot-avatar">
                            <Bot size={20} />
                        </div>
                        <div>
                            <span className="bot-name">AI Assistant</span>
                            <span className="bot-status">Online</span>
                        </div>
                    </div>
                    <div className="header-actions">
                        <button className="header-btn" onClick={onToggle}>
                            <Minimize2 size={18} />
                        </button>
                        <button className="header-btn" onClick={onToggle}>
                            <X size={18} />
                        </button>
                    </div>
                </div>

                <div className="chatbot-messages">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`message ${msg.type}`}>
                            <div className="message-avatar">
                                {msg.type === 'bot' ? <Bot size={16} /> : <User size={16} />}
                            </div>
                            <div className="message-content">
                                <p>{msg.text}</p>
                            </div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="message bot">
                            <div className="message-avatar">
                                <Bot size={16} />
                            </div>
                            <div className="message-content typing">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>
                    )}
                </div>

                <div className="chatbot-input">
                    <input
                        type="text"
                        placeholder="Type your question..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                    />
                    <button className="send-btn" onClick={handleSend} disabled={!input.trim()}>
                        <Send size={18} />
                    </button>
                </div>
            </div>
        </>
    );
}
