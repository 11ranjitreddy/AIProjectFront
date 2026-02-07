import { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check for existing session
        const savedUser = localStorage.getItem('ai_platform_user');
        const token = localStorage.getItem('auth_token');
        if (savedUser && token) {
            try {
                setUser(JSON.parse(savedUser));
            } catch {
                localStorage.removeItem('ai_platform_user');
                localStorage.removeItem('auth_token');
            }
        }
        setIsLoading(false);
    }, []);

    /**
     * Helper to process login success (common for direct login and OTP verification)
     */
    const handleLoginSuccess = (response) => {
        if (response.success && response.token) {
            // Store JWT token
            localStorage.setItem('auth_token', response.token);

            // Store user data
            const userData = {
                id: response.user.id,
                name: response.user.name,
                email: response.user.email,
                role: response.user.role,
                department: response.user.department,
                avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(response.user.name)}&background=3b82f6&color=fff`
            };

            setUser(userData);
            localStorage.setItem('ai_platform_user', JSON.stringify(userData));
            return { success: true, directLogin: true };
        }
        return { success: false, message: 'Invalid response from server' };
    };

    /**
     * Step 1: Send credentials to backend
     * Returns success: true, requiresOtp: true OR directLogin: true
     */
    const login = async (email, password) => {
        try {
            const response = await authApi.login(email, password);

            if (response.success) {
                if (response.requiresOtp) {
                    return {
                        success: true,
                        requiresOtp: true,
                        message: response.message
                    };
                } else if (response.token) {
                    // Direct login (email was already verified)
                    return handleLoginSuccess(response);
                }
            }

            return {
                success: false,
                message: response.message || 'Login failed'
            };
        } catch (error) {
            console.error('Login error:', error);
            return {
                success: false,
                message: error.response?.data?.message || 'Connection error. Please try again.'
            };
        }
    };

    /**
     * Step 2: Verify OTP and receive JWT token
     */
    const verifyOtp = async (email, role, otp) => {
        try {
            const response = await authApi.verifyOtp(email, otp);

            if (response.success && response.token) {
                return handleLoginSuccess(response);
            }

            return {
                success: false,
                message: response.message || 'Verification failed'
            };
        } catch (error) {
            console.error('OTP verification error:', error);
            return {
                success: false,
                message: error.response?.data?.message || 'Verification failed. Please try again.'
            };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('ai_platform_user');
        localStorage.removeItem('auth_token');
    };

    const updateProfile = (updates) => {
        if (user) {
            const updatedUser = { ...user, ...updates };
            setUser(updatedUser);
            localStorage.setItem('ai_platform_user', JSON.stringify(updatedUser));
        }
    };

    const value = {
        user,
        isLoading,
        isAuthenticated: !!user,
        isStudent: user?.role === 'student',
        isAdmin: user?.role === 'admin',
        login,
        verifyOtp,
        logout,
        updateProfile
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

export default AuthContext;
