import { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    Lock,
    ArrowRight,
    Building2,
    Mail,
    ChevronLeft,
    Brain,
    Shield
} from 'lucide-react';
import './Login.css';

export default function Login() {
    const [step, setStep] = useState(1); // 1: Credentials, 2: OTP
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    // OTP State for 6 boxes
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const otpInputRefs = useRef([]);

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [detectedRole, setDetectedRole] = useState('student');

    const { login, verifyOtp } = useAuth();
    const navigate = useNavigate();

    // Handle OTP Input Change
    const handleOtpChange = (index, value) => {
        // Only allow numbers
        if (isNaN(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto-focus next input
        if (value !== '' && index < 5) {
            otpInputRefs.current[index + 1].focus();
        }
    };

    // Handle Backspace
    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace') {
            if (otp[index] === '' && index > 0) {
                otpInputRefs.current[index - 1].focus();
            }
        }
    };

    // Handle Paste (optional but good UX)
    const handlePaste = (e) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text').slice(0, 6).split('');
        if (pastedData.every(char => !isNaN(char))) {
            const newOtp = [...otp];
            pastedData.forEach((char, index) => {
                if (index < 6) newOtp[index] = char;
            });
            setOtp(newOtp);
            // Focus last filled or last box
            const focusIndex = Math.min(pastedData.length, 5);
            otpInputRefs.current[focusIndex].focus();
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const role = formData.email.includes('admin') ? 'admin' : 'student';
            setDetectedRole(role);

            const result = await login(formData.email, formData.password);

            if (result.success) {
                if (result.directLogin) {
                    // Email was already verified, logged in directly
                    navigate(role === 'student' ? '/student/dashboard' : '/admin/dashboard');
                } else if (result.requiresOtp) {
                    // First time login, need to verify OTP
                    setStep(2);
                }
            } else {
                setError(result.message || 'Invalid credentials');
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const otpCode = otp.join('');
        if (otpCode.length < 6) {
            setError('Please enter the full 6-digit code');
            setLoading(false);
            return;
        }

        try {
            const result = await verifyOtp(formData.email, detectedRole, otpCode);
            if (result.success) {
                navigate(detectedRole === 'student' ? '/student/dashboard' : '/admin/dashboard');
            } else {
                setError(result.message || 'Invalid OTP');
            }
        } catch (err) {
            setError('Verification failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-wrapper">
                {/* Left Section (60%): Brand & Value Prop */}
                <div className="login-brand-section">
                    <div className="brand-content">
                        <h1>Elevate Your Campus <br />Intelligence with <span>AI</span></h1>
                        <p className="subtitle">The unified AI platform for automated campus management and student success.</p>

                        <div className="features-list">
                            <div className="feature-item">
                                <div className="feature-icon">
                                    <Brain size={24} />
                                </div>
                                <div className="feature-text">
                                    <h4>AI Interviewing</h4>
                                    <p>Real-time automated vocal and sentiment assessments</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon">
                                    <Shield size={24} />
                                </div>
                                <div className="feature-text">
                                    <h4>Smart Monitoring</h4>
                                    <p>Automated face verification and attendance tracking</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Section (40%): Login Form */}
                <div className="login-form-section">
                    <div className="login-card">
                        <div className="login-header">
                            <div className="app-icon">
                                <Building2 size={32} />
                            </div>
                            <h2>Welcome Back</h2>
                        </div>

                        <div className="form-container">
                            {step === 1 ? (
                                <form onSubmit={handleLogin} className="login-form">
                                    <div className="input-group">
                                        <Mail className="input-icon" size={20} />
                                        <input
                                            type="email"
                                            placeholder="Email Address"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            required
                                        />
                                    </div>

                                    <div className="input-group">
                                        <Lock className="input-icon" size={20} />
                                        <input
                                            type="password"
                                            placeholder="Password"
                                            value={formData.password}
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                            required
                                        />
                                    </div>

                                    {error && <div className="error-message">{error}</div>}

                                    <button type="submit" className="login-btn" disabled={loading}>
                                        {loading ? 'Logging in...' : 'Login'}
                                    </button>

                                    <Link to="/forgot-password" title="Restore access" className="forgot-link">
                                        Forgot password?
                                    </Link>

                                    <div className="demo-hint">
                                        <p>Demo: student@college.edu / student123</p>
                                    </div>
                                </form>
                            ) : (
                                <form onSubmit={handleVerifyOtp} className="login-form otp-step">
                                    <div className="step-header">
                                        <button
                                            type="button"
                                            className="back-btn"
                                            onClick={() => { setStep(1); setError(''); setOtp(['', '', '', '', '', '']); }}
                                        >
                                            <ChevronLeft size={20} />
                                        </button>
                                        <h3>Enter Verification Code</h3>
                                    </div>

                                    <p className="otp-instruction">
                                        Enter the 6-digit code sent to<br /><strong>{formData.email}</strong>
                                    </p>

                                    <div className="otp-box-container">
                                        {otp.map((digit, index) => (
                                            <input
                                                key={index}
                                                ref={el => otpInputRefs.current[index] = el}
                                                type="text"
                                                maxLength={1}
                                                value={digit}
                                                onChange={(e) => handleOtpChange(index, e.target.value)}
                                                onKeyDown={(e) => handleKeyDown(index, e)}
                                                onPaste={handlePaste}
                                                className="otp-box"
                                                autoFocus={index === 0}
                                            />
                                        ))}
                                    </div>

                                    {error && <div className="error-message">{error}</div>}

                                    <button type="submit" className="login-btn" disabled={loading}>
                                        {loading ? 'Verifying...' : 'Login'}
                                    </button>

                                    <div className="demo-hint">
                                        <p>Demo OTP: <strong>123456</strong></p>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
