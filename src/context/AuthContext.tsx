
import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    role: 'admin' | 'user';
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for existing session
        const storedUser = localStorage.getItem('ai-lead-gen-user');
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error("Failed to parse user from local storage", e);
                localStorage.removeItem('ai-lead-gen-user');
            }
        }
        setLoading(false);
    }, []);

    const login = async (email: string, password: string) => {
        // Mock login - accept any valid email/password for demo
        // In a real app, you'd validate against a backend
        return new Promise<void>((resolve) => {
            setTimeout(() => {
                const mockUser: User = {
                    id: 'user-' + Date.now(),
                    name: email.split('@')[0], // Derive name from email for mock
                    email: email,
                    role: 'admin',
                    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
                };
                setUser(mockUser);
                localStorage.setItem('ai-lead-gen-user', JSON.stringify(mockUser));
                resolve();
            }, 800);
        });
    };

    const register = async (name: string, email: string, password: string) => {
        // Mock registration
        return new Promise<void>((resolve) => {
            setTimeout(() => {
                const newUser: User = {
                    id: 'user-' + Date.now(),
                    name,
                    email,
                    role: 'admin',
                    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
                };
                setUser(newUser);
                localStorage.setItem('ai-lead-gen-user', JSON.stringify(newUser));
                resolve();
            }, 800);
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('ai-lead-gen-user');
    };

    return (
        <AuthContext.Provider value={{
            user,
            loading,
            login,
            register,
            logout,
            isAuthenticated: !!user
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
