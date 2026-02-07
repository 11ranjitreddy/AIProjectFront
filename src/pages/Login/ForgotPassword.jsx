import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, Send, CheckCircle } from 'lucide-react';
import { authApi } from '../../api';
import './Login.css';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const response = await authApi.forgotPassword(email);
            if (response.success) {
                setIsSuccess(true);
            } else {
                setError(response.message || 'Something went wrong');
            }
        } catch (err) {
            setError('Connection error. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-card">
                    <div className="login-header">
                        <div className="logo-circle">
                            <Mail size={32} />
                        </div>
                        <h1>Forgot Password</h1>
                        {!isSuccess && (
                            <p>Enter your email address and we'll send you a link to reset your password.</p>
                        )}
                    </div>

                    {isSuccess ? (
                        <div className="success-message">
                            <CheckCircle size={64} className="success-icon" />
                            <h2>Check Your Email</h2>
                            <p>
                                If an account exists with <strong>{email}</strong>, you will receive a password reset link shortly.
                            </p>
                            <p className="note">
                                Don't see it? Check your spam folder.
                            </p>
                            <Link to="/login" className="back-to-login">
                                <ArrowLeft size={18} />
                                Back to Login
                            </Link>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="login-form">
                            {error && <div className="error-message">{error}</div>}

                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <div className="input-wrapper">
                                    <Mail size={18} className="input-icon" />
                                    <input
                                        type="email"
                                        id="email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        autoFocus
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="login-btn"
                                disabled={isLoading || !email}
                            >
                                {isLoading ? (
                                    <span className="loading-spinner"></span>
                                ) : (
                                    <>
                                        <Send size={18} />
                                        Send Reset Link
                                    </>
                                )}
                            </button>

                            <Link to="/login" className="forgot-password-link">
                                <ArrowLeft size={16} />
                                Back to Login
                            </Link>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
