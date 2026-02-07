import { useState, useEffect, useRef } from 'react';
import {
    Mic,
    Square,
    Play,
    Pause,
    RotateCcw,
    CheckCircle2,
    AlertCircle,
    Volume2,
    Lock,
    ChevronRight,
    Home
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Interview.css';

const interviewData = {
    company: 'TechCorp Solutions',
    role: 'Frontend Developer',
    totalQuestions: 5,
    questions: [
        { id: 1, duration: 15 }, // Duration in seconds for mock audio
        { id: 2, duration: 20 },
        { id: 3, duration: 18 },
        { id: 4, duration: 25 },
        { id: 5, duration: 10 }
    ]
};

export default function Interview() {
    const navigate = useNavigate();
    const [step, setStep] = useState('intro'); // intro, question, recording, completed
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [recordingTime, setRecordingTime] = useState(0);
    const [audioProgress, setAudioProgress] = useState(0);
    const [hasPermission, setHasPermission] = useState(null);
    const [error, setError] = useState(null);

    const timerRef = useRef(null);
    const audioTimerRef = useRef(null);

    // cleanup timers
    useEffect(() => {
        return () => {
            clearInterval(timerRef.current);
            clearInterval(audioTimerRef.current);
        };
    }, []);

    // Request Mic Permission
    const requestPermission = async () => {
        try {
            await navigator.mediaDevices.getUserMedia({ audio: true });
            setHasPermission(true);
            setError(null);
        } catch (err) {
            setHasPermission(false);
            setError('Microphone access denied. Please allow access to proceed.');
        }
    };

    // Mock Audio Player Logic
    const playQuestion = () => {
        if (isPlaying) return;
        setIsPlaying(true);
        let progress = audioProgress; // Resume from where stopped

        // If completed or reset, start from 0
        if (progress >= 100) progress = 0;

        const duration = interviewData.questions[currentQuestion].duration * 10; // * 10 for faster demo
        const stepTime = 100; // Update every 100ms
        const increment = (100 / duration) * (stepTime / 1000) * 100; // simple percentage increment

        audioTimerRef.current = setInterval(() => {
            setAudioProgress(prev => {
                if (prev >= 100) {
                    clearInterval(audioTimerRef.current);
                    setIsPlaying(false);
                    return 100;
                }
                return prev + 0.5; // Artificial speed for demo
            });
        }, 50);
    };

    const pauseQuestion = () => {
        clearInterval(audioTimerRef.current);
        setIsPlaying(false);
    };

    const replayQuestion = () => {
        clearInterval(audioTimerRef.current);
        setAudioProgress(0);
        setIsPlaying(false);
        setTimeout(playQuestion, 100);
    };

    // Recording Logic
    const startRecording = () => {
        setIsRecording(true);
        setRecordingTime(0);
        timerRef.current = setInterval(() => {
            setRecordingTime(prev => prev + 1);
        }, 1000);
    };

    const stopRecording = () => {
        clearInterval(timerRef.current);
        setIsRecording(false);
        // Move to next question or finish
        if (currentQuestion < interviewData.totalQuestions - 1) {
            setTimeout(() => {
                setCurrentQuestion(prev => prev + 1);
                setStep('question');
                setAudioProgress(0);
                setIsPlaying(false);
            }, 500);
        } else {
            setStep('completed');
        }
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    // Prevent Navigation/Refresh (Visual Warning only for React SPA)
    useEffect(() => {
        const handleBeforeUnload = (e) => {
            if (step !== 'intro' && step !== 'completed') {
                e.preventDefault();
                e.returnValue = '';
            }
        };
        window.addEventListener('beforeunload', handleBeforeUnload);
        return () => window.removeEventListener('beforeunload', handleBeforeUnload);
    }, [step]);

    // --- RENDER STEPS ---

    // 1. Entry Screen
    if (step === 'intro') {
        return (
            <div className="interview-base intro-step">
                <div className="content-card">
                    <div className="icon-badge">
                        <Mic size={32} />
                    </div>
                    <h1>AI Voice Interview</h1>
                    <p className="subtitle">Role: {interviewData.role} at {interviewData.company}</p>

                    <div className="instructions-list">
                        <div className="instruction-item">
                            <Volume2 size={20} />
                            <span>Questions will be asked in <strong>audio only</strong></span>
                        </div>
                        <div className="instruction-item">
                            <Mic size={20} />
                            <span>Answer using your <strong>microphone</strong></span>
                        </div>
                        <div className="instruction-item">
                            <Lock size={20} />
                            <span>Do not refresh or leave the page</span>
                        </div>
                    </div>

                    {error && <div className="error-message"><AlertCircle size={16} /> {error}</div>}

                    {!hasPermission ? (
                        <button className="primary-btn" onClick={requestPermission}>
                            Check Microphone Access
                        </button>
                    ) : (
                        <div className="ready-state">
                            <div className="success-message"><CheckCircle2 size={16} /> Microphone Connected</div>
                            <button className="primary-btn start" onClick={() => setStep('question')}>
                                Start Interview <ChevronRight size={18} />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // 4. Completion Screen
    if (step === 'completed') {
        return (
            <div className="interview-base completed-step">
                <div className="content-card">
                    <div className="success-ring">
                        <CheckCircle2 size={48} />
                    </div>
                    <h1>Interview Completed</h1>
                    <p>Your responses have been securely recorded and are being analyzed by our AI.</p>

                    <button className="primary-btn home" onClick={() => navigate('/student/dashboard')}>
                        <Home size={18} /> Return to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    // Main Interface (Question & Recording)
    return (
        <div className="interview-base active-session">
            {/* Progress Bar */}
            <div className="progress-container">
                <div className="progress-label">
                    <span>Question {currentQuestion + 1} of {interviewData.totalQuestions}</span>
                    <span>{Math.round(((currentQuestion + 1) / interviewData.totalQuestions) * 100)}%</span>
                </div>
                <div className="progress-track">
                    <div
                        className="progress-fill"
                        style={{ width: `${((currentQuestion) / interviewData.totalQuestions) * 100}%` }}
                    ></div>
                </div>
            </div>

            <div className="active-content">
                {step === 'question' ? (
                    /* 2. Audio Question Screen */
                    <div className="question-card">
                        <div className="status-label">Listen to the Question</div>

                        <div className="audio-visualizer">
                            <div className={`waveform ${isPlaying ? 'playing' : ''}`}>
                                {[...Array(20)].map((_, i) => (
                                    <div key={i} className="bar" style={{ animationDelay: `${i * 0.05}s` }}></div>
                                ))}
                            </div>
                        </div>

                        <div className="audio-controls">
                            {isPlaying ? (
                                <button className="control-btn pause" onClick={pauseQuestion}>
                                    <Pause size={32} />
                                </button>
                            ) : (
                                <button className="control-btn play" onClick={playQuestion}>
                                    <Play size={32} />
                                </button>
                            )}
                            {audioProgress > 0 && !isPlaying && (
                                <button className="control-btn replay" onClick={replayQuestion}>
                                    <RotateCcw size={24} />
                                </button>
                            )}
                        </div>

                        <div className="audio-progress">
                            <div className="track">
                                <div className="fill" style={{ width: `${audioProgress}%` }}></div>
                            </div>
                        </div>

                        <button
                            className="primary-btn ready-answer"
                            disabled={audioProgress < 90} // Force listen (mocked as 90%)
                            onClick={() => {
                                pauseQuestion();
                                setStep('recording');
                            }}
                        >
                            I'm Ready to Answer <ChevronRight size={18} />
                        </button>
                    </div>
                ) : (
                    /* 3. Voice Answer Screen */
                    <div className="recording-card">
                        <div className="status-label recording">
                            {isRecording ? 'Recording Answer...' : 'Ready to Record'}
                        </div>

                        <div className={`mic-container ${isRecording ? 'active' : ''}`}>
                            <Mic size={48} />
                            {isRecording && <div className="pulse-ring"></div>}
                        </div>

                        <div className="timer-display">
                            {formatTime(recordingTime)}
                        </div>

                        <div className="recording-controls">
                            {!isRecording ? (
                                <button className="record-btn start" onClick={startRecording}>
                                    <div className="inner-dot"></div>
                                    Start Recording
                                </button>
                            ) : (
                                <button className="record-btn stop" onClick={stopRecording}>
                                    <Square size={24} fill="currentColor" />
                                    Stop & Submit
                                </button>
                            )}
                        </div>

                        <p className="recording-hint">
                            {isRecording ? "Speak clearly. Click stop when finished." : "Click start when you are ready to speak."}
                        </p>
                    </div>
                )}
            </div>

            <div className="session-security">
                <Lock size={14} /> Secure Interview Environment • Do not refresh
            </div>
        </div>
    );
}
