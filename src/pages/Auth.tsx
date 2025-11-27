import React, { useState, useEffect } from 'react';
import './Auth.css';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '@/context/AuthContext';

const Auth = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { login, register, resetPassword, loginWithGoogle } = useAuth();
    const isLogin = location.pathname === '/login';

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [role, setRole] = useState<'customer' | 'seller'>('customer');
    const [loading, setLoading] = useState(false);
    const [isForgotPassword, setIsForgotPassword] = useState(false);

    // Reset form when switching modes
    useEffect(() => {
        setEmail('');
        setPassword('');
        setFullName('');
        setPhone('');
        setRole('customer');
        setIsForgotPassword(false);
    }, [location.pathname]);

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isForgotPassword) {
                await resetPassword(email);
                toast.success('Password reset email sent!');
                setIsForgotPassword(false);
            } else if (isLogin) {
                await login(email, password, role);
                navigate(role === 'seller' ? '/admin/pricing' : '/');
            } else {
                await register(email, password, fullName, phone, role);
                navigate(role === 'seller' ? '/admin/pricing' : '/');
            }
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="square">
                <i style={{ '--clr': '#00ff0a' } as React.CSSProperties}></i>
                <i style={{ '--clr': '#ff0057' } as React.CSSProperties}></i>
                <i style={{ '--clr': '#fffd44' } as React.CSSProperties}></i>
                <div className="login">
                    <h2>{isForgotPassword ? 'Reset Password' : (isLogin ? 'Login' : 'Register')}</h2>

                    {!isForgotPassword && (
                        <div className="role-toggle">
                            <button
                                type="button"
                                onClick={() => setRole('customer')}
                                className={role === 'customer' ? 'active' : ''}
                            >
                                Customer
                            </button>
                            <button
                                type="button"
                                onClick={() => setRole('seller')}
                                className={role === 'seller' ? 'active' : ''}
                            >
                                Seller
                            </button>
                        </div>
                    )}

                    <form onSubmit={handleAuth} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {!isLogin && !isForgotPassword && (
                            <>
                                <div className="inputBx">
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="inputBx">
                                    <input
                                        type="tel"
                                        placeholder="Phone Number"
                                        value={phone}
                                        onChange={(e) => {
                                            const value = e.target.value.replace(/\D/g, '');
                                            if (value.length <= 10) {
                                                setPhone(value);
                                            }
                                        }}
                                        required
                                        maxLength={10}
                                        pattern="[0-9]{10}"
                                        title="Please enter exactly 10 digits"
                                    />
                                </div>
                            </>
                        )}
                        <div className="inputBx">
                            <input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        {!isForgotPassword && (
                            <div className="inputBx">
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        )}
                        <div className="inputBx">
                            <input type="submit" value={loading ? 'Processing...' : (isForgotPassword ? 'Send Reset Link' : (isLogin ? `Sign in as ${role}` : 'Register'))} disabled={loading} />
                        </div>
                        <div className="inputBx" style={{ marginTop: '10px' }}>
                            <button
                                type="button"
                                onClick={() => loginWithGoogle(role)}
                                style={{
                                    width: '100%',
                                    padding: '10px',
                                    background: '#fff',
                                    color: '#333',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    fontWeight: 'bold',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '10px'
                                }}
                            >
                                <img src="https://www.google.com/favicon.ico" alt="Google" style={{ width: '18px', height: '18px' }} />
                                Sign in with Google
                            </button>
                        </div>
                    </form>
                    <div className="links">
                        {!isForgotPassword && isLogin && (
                            <button type="button" onClick={() => setIsForgotPassword(true)}>Forgot Password?</button>
                        )}
                        {isForgotPassword && (
                            <button type="button" onClick={() => setIsForgotPassword(false)}>Back to Login</button>
                        )}
                        {!isForgotPassword && (
                            <button type="button" onClick={() => navigate(isLogin ? '/register' : '/login')}>
                                {isLogin ? 'Register' : 'Login'}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Auth;
