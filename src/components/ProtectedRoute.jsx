import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function ProtectedRoute({ children, allowedRole }) {
    const { user, isLoading, isAuthenticated } = useAuth();
    const location = useLocation();

    if (isLoading) {
        return (
            <div className="loading-screen">
                <div className="loading-spinner"></div>
                <p>Loading...</p>
                <style>{`
          .loading-screen {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 1rem;
            background: var(--student-bg);
          }
          .loading-spinner {
            width: 40px;
            height: 40px;
            border: 3px solid var(--student-border);
            border-top-color: var(--student-primary);
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // Check if user has the correct role
    if (allowedRole && user.role !== allowedRole) {
        // Redirect to their appropriate dashboard
        const redirectPath = user.role === 'admin' ? '/admin' : '/student';
        return <Navigate to={redirectPath} replace />;
    }

    return children;
}

export function PublicRoute({ children }) {
    const { user, isLoading, isAuthenticated } = useAuth();

    if (isLoading) {
        return null;
    }

    if (isAuthenticated) {
        // Redirect authenticated users to their dashboard
        const redirectPath = user.role === 'admin' ? '/admin' : '/student';
        return <Navigate to={redirectPath} replace />;
    }

    return children;
}
